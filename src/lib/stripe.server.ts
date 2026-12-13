import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { pieceById, type PieceId } from "@/lib/catalog";
import { copy } from "@/lib/copy";
import { isLang, localizedPath, marketByCountry, priceOf, type Market } from "@/lib/markets";
import { fulfill, type FulfillInput, type FulfillResult } from "@/lib/fulfill.server";
import { lookById } from "@/lib/looks";
import type { HouseOrder, Line } from "@/lib/store";

function env(name: string) {
  const value = process.env[name]?.trim();
  return value || undefined;
}

function stripeKey() {
  return env("STRIPE_SECRET_KEY") ?? env("STRIPE_API_KEY") ?? env("STRIPE_SECRET");
}

function clip(value: string, max = 450) {
  return value.trim().slice(0, max);
}

function siteOrigin(fallback: string) {
  const raw = env("URL") ?? env("DEPLOY_PRIME_URL") ?? fallback;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

async function stripe(
  path: string,
  body?: URLSearchParams,
  method: "GET" | "POST" = body ? "POST" : "GET",
) {
  const key = stripeKey();
  if (!key) throw new Error("STRIPE_SECRET_KEY em falta");
  const response = await fetch(`https://api.stripe.com/v1${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      ...(body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body: body ? body.toString().replaceAll("%7BCHECKOUT_SESSION_ID%7D", "{CHECKOUT_SESSION_ID}") : undefined,
  });
  const json = (await response.json()) as {
    error?: { message?: string };
    url?: string;
    id?: string;
    payment_status?: string;
    metadata?: Record<string, string>;
    payment_intent?: string | { id: string; metadata?: Record<string, string> };
    data?: { id: string; percentage: number; metadata?: Record<string, string> }[];
  };
  if (!response.ok) throw new Error(json.error?.message || `Stripe ${response.status}`);
  return json;
}

function priced(items: Line[], country: string) {
  const lines: { id: PieceId; qty: number; cents: number }[] = [];
  for (const line of items) {
    const piece = pieceById(line.id);
    if (!piece) throw new Error("Pieza desconocida");
    const qty = Math.max(1, Math.min(9, Math.floor(line.qty) || 1));
    lines.push({ id: piece.id, qty, cents: priceOf(piece.id, country) });
  }
  if (lines.length === 0) throw new Error("La cesta está vacía");
  return lines;
}

const taxCache = new Map<string, string>();

const taxName: Record<Market["country"], string> = {
  ES: "IVA",
  GB: "VAT",
  DE: "MwSt.",
  IT: "IVA",
  NL: "btw",
  BE: "TVA",
  PL: "VAT",
  IE: "VAT",
  US: "Tax",
  CA: "GST",
};

async function ensureTaxRate(market: Market) {
  if (market.country === "ES") return market.taxRate;
  const cached = taxCache.get(market.country);
  if (cached) return cached;
  const listed = await stripe("/tax_rates?active=true&inclusive=true&limit=100");
  const found = listed.data?.find(
    (rate) => rate.metadata?.country === market.country && Number(rate.percentage) === market.vat,
  );
  if (found?.id) {
    taxCache.set(market.country, found.id);
    return found.id;
  }
  const body = new URLSearchParams();
  body.set("display_name", taxName[market.country]);
  body.set("inclusive", "true");
  body.set("percentage", String(market.vat));
  body.set("country", market.country);
  body.set("jurisdiction", market.country);
  body.set("description", `staysutra ${market.country} ${market.vat}% included`);
  body.set("metadata[country]", market.country);
  body.set("metadata[vat]", String(market.vat));
  const created = await stripe("/tax_rates", body);
  if (!created.id) throw new Error("Stripe no creó el impuesto");
  taxCache.set(market.country, created.id);
  return created.id;
}

export async function beginCheckout(input: FulfillInput) {
  const origin = siteOrigin(input.origin);
  if (!origin) return { error: "Origem do site inválida." };
  let lines: { id: PieceId; qty: number; cents: number }[];
  try {
    lines = priced(input.items, input.country);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Pedido inválido" };
  }
  if (!stripeKey()) return { error: "STRIPE_SECRET_KEY em falta" };

  const market = marketByCountry(input.country);
  let tax = "";
  if (market.vat > 0) {
    tax = market.taxRate;
    try {
      tax = await ensureTaxRate(market);
    } catch {
      tax = market.taxRate;
    }
  }
  const speech = copy[input.lang];
  const body = new URLSearchParams();
  body.set("mode", "payment");
  body.set("customer_email", input.email);
  body.set("success_url", `${origin}${localizedPath(input.lang, "/listo")}?session_id={CHECKOUT_SESSION_ID}`);
  body.set("cancel_url", `${origin}${localizedPath(input.lang, "/pedido")}`);
  lines.forEach((line, index) => {
    body.set(`line_items[${index}][quantity]`, String(line.qty));
    body.set(`line_items[${index}][price_data][currency]`, market.currency.toLowerCase());
    body.set(`line_items[${index}][price_data][unit_amount]`, String(line.cents));
    body.set(`line_items[${index}][price_data][tax_behavior]`, "inclusive");
    if (tax) body.set(`line_items[${index}][tax_rates][0]`, tax);
    body.set(
      `line_items[${index}][price_data][product_data][name]`,
      `${speech.piece[line.id].name} · ${lookById(input.look)[input.lang]}`,
    );
  });
  const meta: Record<string, string> = {
    id: clip(input.id, 40),
    email: clip(input.email),
    house: clip(input.house),
    city: clip(input.city),
    wifi: clip(input.wifi),
    password: clip(input.password),
    recipient: clip(input.recipient),
    address: clip(input.address),
    postcode: clip(input.postcode, 12),
    phone: clip(input.phone, 30),
    items: lines.map((line) => `${line.id}:${line.qty}`).join(","),
    total: String(lines.reduce((sum, line) => sum + line.cents * line.qty, 0)),
    look: lookById(input.look).id,
    country: market.country,
    lang: input.lang,
    currency: market.currency,
  };
  for (const [key, value] of Object.entries(meta)) body.set(`metadata[${key}]`, value);

  try {
    const session = await stripe("/checkout/sessions", body);
    if (!session.url) return { error: "Stripe não devolveu o pagamento." };
    return { url: session.url };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Stripe" };
  }
}

function orderFrom(meta: Record<string, string>, result: FulfillResult): HouseOrder {
  const items: Line[] = [];
  for (const part of meta.items.split(",")) {
    const [id, qty] = part.split(":");
    if (id !== "libro" && id !== "acrilico" && id !== "madera" && id !== "visitas") continue;
    items.push({ id, qty: Number(qty) || 1 });
  }
  return {
    id: meta.id,
    email: meta.email,
    house: meta.house,
    city: meta.city,
    wifi: meta.wifi,
    password: meta.password,
    recipient: meta.recipient ?? "",
    address: meta.address ?? "",
    postcode: meta.postcode ?? "",
    phone: meta.phone ?? "",
    items,
    total: Number(meta.total) || 0,
    gelatoId: result.gelatoId,
    gelatoNote: result.gelatoNote,
    mailNote: result.mailNote,
    look: lookById(meta.look).id,
    country: marketByCountry(meta.country).country,
  };
}

async function paymentIntent(sessionId: string) {
  const session = await stripe(`/checkout/sessions/${sessionId}?expand[]=payment_intent`);
  const intent = session.payment_intent;
  const id = typeof intent === "string" ? intent : intent?.id;
  const metadata = typeof intent === "object" && intent ? intent.metadata ?? {} : {};
  return { session, id, metadata };
}

async function mark(intentId: string, fields: Record<string, string>) {
  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(fields)) body.set(`metadata[${key}]`, clip(value, 490));
  await stripe(`/payment_intents/${intentId}`, body);
}

export async function finishCheckout(sessionId: string): Promise<{ order: HouseOrder } | { error: string }> {
  if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return { error: "Sesión de pago inválida." };
  if (!stripeKey()) return { error: "STRIPE_SECRET_KEY em falta" };
  let session: Awaited<ReturnType<typeof paymentIntent>>;
  try {
    session = await paymentIntent(sessionId);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Stripe" };
  }
  if (session.session.payment_status !== "paid" || !session.id) {
    return { error: "El pago no está hecho." };
  }
  const meta = session.session.metadata ?? {};
  if (!meta.id || !meta.email || !meta.items) return { error: "Faltan los datos del pedido." };

  if (session.metadata.fulfilled === "1") {
    return {
      order: orderFrom(meta, {
        gelatoId: session.metadata.gelatoId || null,
        gelatoNote: session.metadata.gelatoNote || null,
        mailNote: session.metadata.mailNote || null,
      }),
    };
  }

  const claim = randomBytes(8).toString("hex");
  if (session.metadata.fulfilled === "sending") {
    return { error: "El pedido se está cerrando. Recarga en un momento." };
  }
  try {
    await mark(session.id, { fulfilled: "sending", claim });
    const again = await paymentIntent(sessionId);
    if (again.metadata.claim !== claim) {
      if (again.metadata.fulfilled === "1") {
        return {
          order: orderFrom(meta, {
            gelatoId: again.metadata.gelatoId || null,
            gelatoNote: again.metadata.gelatoNote || null,
            mailNote: again.metadata.mailNote || null,
          }),
        };
      }
      return { error: "El pedido se está cerrando. Recarga en un momento." };
    }
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Stripe" };
  }

  const input: FulfillInput = {
    id: meta.id,
    email: meta.email,
    house: meta.house,
    city: meta.city,
    wifi: meta.wifi,
    password: meta.password,
    recipient: meta.recipient ?? "",
    address: meta.address ?? "",
    postcode: meta.postcode ?? "",
    phone: meta.phone ?? "",
    items: orderFrom(meta, { gelatoId: null, gelatoNote: null, mailNote: null }).items,
    total: Number(meta.total) || 0,
    origin: env("URL") ?? "https://staysutra.com",
    look: lookById(meta.look).id,
    lang: isLang(meta.lang) ? meta.lang : "es",
    country: marketByCountry(meta.country).country,
  };
  const result = await fulfill(input);
  try {
    await mark(session.id, {
      fulfilled: "1",
      claim,
      gelatoId: result.gelatoId ?? "",
      gelatoNote: result.gelatoNote ?? "",
      mailNote: result.mailNote ?? "",
    });
  } catch {
    // The mail already went. The next visit may send it again.
  }
  return { order: orderFrom(meta, result) };
}

export function stripeEvent(payload: string, header: string | null) {
  const secret = env("STRIPE_WEBHOOK_SECRET");
  if (!secret || !header) return null;
  let timestamp = "";
  const signatures: string[] = [];
  for (const part of header.split(",")) {
    const [key, value] = part.split("=");
    if (key === "t") timestamp = value ?? "";
    if (key === "v1" && value) signatures.push(value);
  }
  if (!timestamp || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return null;
  const expected = createHmac("sha256", secret).update(`${timestamp}.${payload}`).digest("hex");
  const ok = signatures.some((signature) => {
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
  });
  if (!ok) return null;
  return JSON.parse(payload) as {
    type?: string;
    data?: { object?: { id?: string } };
  };
}
