import { pieceById, pieces, type PieceId } from "@/lib/catalog";
import { company } from "@/lib/company";
import { copy } from "@/lib/copy";
import { guideBySlug, guides, guideText } from "@/lib/guides";
import { lookById, looks, type LookId } from "@/lib/looks";
import { formatMoney, isCountry, isLang, localizedPath, marketByCountry, markets, priceOf } from "@/lib/markets";
import { cartTotal, type Line } from "@/lib/store";

type Rpc = {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: { name?: string; arguments?: Record<string, unknown> };
};

const tools = [
  {
    name: "catalogo",
    description:
      "Lista los productos de staysutra. El precio depende del país: EUR, GBP en el Reino Unido, PLN en Polonia. El IVA va incluido.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "pieza",
    description: "Ficha de un producto: libro, acrilico, madera o visitas.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", enum: ["libro", "acrilico", "madera", "visitas"] },
      },
      required: ["id"],
      additionalProperties: false,
    },
  },
  {
    name: "guias",
    description:
      "Sin slug, la lista de guías. Con slug, el texto. lang: es, en, de, it, nl, pl o fr.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string" },
        lang: { type: "string", enum: ["es", "en", "de", "it", "nl", "pl", "fr"] },
      },
      additionalProperties: false,
    },
  },
  {
    name: "empresa",
    description: "Razón social, dirección y contacto de quien vende staysutra.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "pagar",
    description:
      "Crea un enlace de Stripe. No cobra. La persona abre el enlace y paga. Hace falta el email, la casa, la ciudad, la red y la contraseña. Si hay placa o libro de visitas, también el nombre, la dirección y el código postal. country: ES, GB, DE, IT, NL, BE, PL o IE.",
    inputSchema: {
      type: "object",
      properties: {
        piezas: {
          type: "array",
          minItems: 1,
          items: {
            type: "object",
            properties: {
              id: { type: "string", enum: ["libro", "acrilico", "madera", "visitas"] },
              qty: { type: "integer", minimum: 1, maximum: 9 },
            },
            required: ["id"],
            additionalProperties: false,
          },
        },
        email: { type: "string" },
        house: { type: "string" },
        city: { type: "string" },
        wifi: { type: "string" },
        password: { type: "string" },
        look: { type: "string", enum: ["papel", "noche"] },
        country: { type: "string", enum: ["ES", "GB", "DE", "IT", "NL", "BE", "PL", "IE"] },
        lang: { type: "string", enum: ["es", "en", "de", "it", "nl", "pl", "fr"] },
        recipient: { type: "string" },
        address: { type: "string" },
        postcode: { type: "string" },
        phone: { type: "string" },
      },
      required: ["piezas", "email", "house", "city", "wifi", "password"],
      additionalProperties: false,
    },
  },
];

function text(id: string | number | null, value: unknown) {
  return Response.json({
    jsonrpc: "2.0",
    id,
    result: { content: [{ type: "text", text: JSON.stringify(value, null, 2) }] },
  });
}

function fail(id: string | number | null, code: number, message: string) {
  return Response.json({ jsonrpc: "2.0", id, error: { code, message } });
}

function catalogo() {
  return pieces.map((piece) => {
    const page = copy.es.piece[piece.id];
    return {
      id: piece.id,
      name: page.name,
      digital: piece.digital,
      summary: page.summary,
      prices: markets.map((market) => ({
        country: market.country,
        currency: market.currency,
        vat: market.vat,
        amount: formatMoney(priceOf(piece.id, market.country), market.country, "es"),
      })),
      url: `https://staysutra.com/pieza/${piece.id}`,
    };
  });
}

function pieza(id: string) {
  const piece = pieceById(id);
  if (!piece) return null;
  const page = copy.es.piece[piece.id as PieceId];
  return {
    id: piece.id,
    name: page.name,
    prices: markets.map((market) => ({
      country: market.country,
      currency: market.currency,
      vat: market.vat,
      amount: formatMoney(priceOf(piece.id, market.country), market.country, "es"),
    })),
    digital: piece.digital,
    body: page.body,
    not: page.not,
    versions: looks.map((look) => ({ id: look.id, name: look.es, note: look.note.es })),
    ships: piece.digital
      ? "PDF y tres textos por correo"
      : "España, Reino Unido, Alemania, Italia, Países Bajos, Bélgica, Polonia, Irlanda, Estados Unidos o Canadá",
    url: `https://staysutra.com/pieza/${piece.id}`,
  };
}

function guias(args: Record<string, unknown>) {
  const asked = typeof args.lang === "string" ? args.lang : "es";
  const lang = isLang(asked) ? asked : "es";
  const slug = typeof args.slug === "string" ? args.slug : "";
  if (!slug) {
    return guides.map((guide) => ({
      slug: guide.slug,
      title: guideText(guide, lang).title,
      url: `https://staysutra.com${localizedPath(lang, `/guias/${guide.slug}`)}`,
    }));
  }
  const guide = guideBySlug(slug);
  if (!guide) return null;
  const page = guideText(guide, lang);
  return { slug, lang, title: page.title, description: page.description, paragraphs: page.paragraphs };
}

function field(args: Record<string, unknown>, key: string) {
  return typeof args[key] === "string" ? args[key].trim() : "";
}

async function pagar(args: Record<string, unknown>) {
  const raw = Array.isArray(args.piezas) ? args.piezas : [];
  const items: Line[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const id = "id" in entry ? String(entry.id) : "";
    const piece = pieceById(id);
    if (!piece) return { error: "Pieza desconocida" };
    const qty = "qty" in entry ? Number(entry.qty) : 1;
    items.push({ id: piece.id, qty: Number.isFinite(qty) ? qty : 1 });
  }
  if (items.length === 0) return { error: "Falta la pieza" };
  const email = field(args, "email");
  const house = field(args, "house");
  const city = field(args, "city");
  const wifi = field(args, "wifi");
  const password = field(args, "password");
  if (!house || !city || !wifi || !password) return { error: "Faltan la casa, la ciudad, la red o la contraseña" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "El correo no vale" };
  const physical = items.some((line) => pieceById(line.id)?.digital === false);
  const recipient = field(args, "recipient");
  const address = field(args, "address");
  const postcode = field(args, "postcode");
  const country = isCountry(field(args, "country")) ? field(args, "country") : "ES";
  const market = marketByCountry(country);
  const asked = field(args, "lang");
  const lang = isLang(asked) ? asked : market.lang;
  if (physical && (!recipient || !address || !market.postcode.test(postcode))) {
    return { error: market.postcodeHint.es };
  }
  const look = lookById(field(args, "look")).id;
  const { beginCheckout } = await import("@/lib/stripe.server");
  const result = await beginCheckout({
    id: `SS-${Math.floor(1000 + Math.random() * 9000)}`,
    email,
    house,
    city,
    wifi,
    password,
    recipient,
    address,
    postcode,
    phone: field(args, "phone"),
    items,
    total: cartTotal(items, market.country),
    origin: "https://staysutra.com",
    look: look as LookId,
    lang,
    country: market.country,
  });
  if ("error" in result) return { error: result.error };
  return {
    url: result.url,
    note: "Este enlace no cobra solo. La persona lo abre y paga en Stripe.",
  };
}

function call(name: string, args: Record<string, unknown>) {
  if (name === "catalogo") return catalogo();
  if (name === "pieza") return pieza(String(args.id ?? ""));
  if (name === "guias") return guias(args);
  if (name === "empresa") return company;
  if (name === "pagar") return pagar(args);
  return undefined;
}

export async function handleMcp(body: Rpc): Promise<Response> {
  const id = body.id ?? null;
  if (body.id === undefined) return new Response(null, { status: 202 });
  if (body.method === "initialize") {
    return Response.json({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2025-06-18",
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "staysutra", version: "1.1.0" },
      },
    });
  }
  if (body.method === "ping") return Response.json({ jsonrpc: "2.0", id, result: {} });
  if (body.method === "tools/list") return Response.json({ jsonrpc: "2.0", id, result: { tools } });
  if (body.method === "tools/call") {
    const name = body.params?.name ?? "";
    const args = body.params?.arguments ?? {};
    const value = await call(name, args);
    if (value === undefined) return fail(id, -32602, "Herramienta desconocida");
    if (value === null) return fail(id, -32602, "No está");
    return text(id, value);
  }
  return fail(id, -32601, "Method not found");
}
