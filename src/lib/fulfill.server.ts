import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import type { Line } from "@/lib/store";
import { copy } from "@/lib/copy";
import { lookById, type LookId } from "@/lib/looks";

export type PrintCard = {
  house: string;
  city: string;
  wifi: string;
  password: string;
  look?: LookId;
};

export type FulfillInput = {
  id: string;
  email: string;
  house: string;
  city: string;
  wifi: string;
  password: string;
  recipient: string;
  address: string;
  postcode: string;
  phone: string;
  items: Line[];
  total: number;
  origin: string;
  look: LookId;
};

export type FulfillResult = {
  gelatoId: string | null;
  gelatoNote: string | null;
  mailNote: string | null;
};

function inkText(value: string, max = 48) {
  return value.replace(/[^\u0000-\u00ff]/g, "").slice(0, max);
}

const DEFAULT_PRODUCT = "cards_pf_a5_pt_350-gsm-coated-silk_cl_4-0_ver";

function env(name: string) {
  const value = process.env[name]?.trim();
  return value || undefined;
}

function packQuantity(items: Line[]) {
  return items.reduce((sum, line) => {
    if (line.id === "pack" || line.id === "casa") return sum + line.qty;
    return sum;
  }, 0);
}

function sealKey() {
  const secret = env("GELATO_API_KEY");
  if (!secret) return null;
  return createHash("sha256").update(secret).digest();
}

export function sealCard(card: PrintCard) {
  const key = sealKey();
  if (!key) return null;
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const enc = Buffer.concat([cipher.update(JSON.stringify(card), "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, enc]).toString("base64url");
}

export function openCard(token: string): PrintCard | null {
  const key = sealKey();
  if (!key) return null;
  try {
    const raw = Buffer.from(token, "base64url");
    const iv = raw.subarray(0, 12);
    const tag = raw.subarray(12, 28);
    const enc = raw.subarray(28);
    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    const json = Buffer.concat([decipher.update(enc), decipher.final()]).toString("utf8");
    const card = JSON.parse(json) as PrintCard;
    if (!card.house || !card.wifi || !card.password) return null;
    return card;
  } catch {
    return null;
  }
}

export async function cardPdf(card: PrintCard) {
  const tone = lookById(card.look);
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([419.53, 595.28]);
  const serif = await pdf.embedFont(StandardFonts.TimesRoman);
  const sans = await pdf.embedFont(StandardFonts.Helvetica);
  const ink = paint(tone.ink);
  const mute = paint(tone.mute);
  page.drawRectangle({ x: 0, y: 0, width: 419.53, height: 595.28, color: paint(tone.paper) });
  page.drawRectangle({ x: 40, y: 540, width: 28, height: 1.2, color: paint(tone.rule) });
  page.drawText("staysutra", { x: 40, y: 516, size: 12, font: serif, color: ink });
  page.drawText(inkText(card.city, 24), { x: 280, y: 516, size: 11, font: sans, color: mute });
  page.drawText(inkText(card.house, 22), { x: 40, y: 460, size: 28, font: serif, color: ink });
  page.drawText("LA RED", { x: 40, y: 400, size: 9, font: sans, color: mute });
  page.drawText(inkText(card.wifi), { x: 40, y: 378, size: 16, font: sans, color: ink });
  page.drawText(inkText(card.password), { x: 40, y: 356, size: 16, font: sans, color: ink });
  page.drawText("LA SALIDA", { x: 40, y: 310, size: 9, font: sans, color: mute });
  page.drawText("Antes de las 11. Luces apagadas. Llaves sobre la mesa.", {
    x: 40,
    y: 290,
    size: 12,
    font: sans,
    color: ink,
  });
  page.drawText("LA BASURA", { x: 40, y: 246, size: 9, font: sans, color: mute });
  page.drawText("Envases al amarillo. El resto al gris. El vidrio al verde.", {
    x: 40,
    y: 226,
    size: 12,
    font: sans,
    color: ink,
  });
  return pdf.save();
}

function paint(hex: string) {
  const n = hex.replace("#", "");
  return rgb(
    Number.parseInt(n.slice(0, 2), 16) / 255,
    Number.parseInt(n.slice(2, 4), 16) / 255,
    Number.parseInt(n.slice(4, 6), 16) / 255,
  );
}

function splitName(recipient: string) {
  const parts = recipient.trim().split(/\s+/).filter(Boolean);
  return {
    firstName: parts[0] ?? "Casa",
    lastName: parts.slice(1).join(" ") || "Stay",
  };
}

function siteOrigin(fallback: string) {
  const fromNetlify = env("URL") ?? env("DEPLOY_PRIME_URL");
  const raw = fromNetlify ?? fallback;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

async function sendMail(to: string, subject: string, text: string) {
  const key = env("RESEND_API_KEY");
  if (!key) return "RESEND_API_KEY em falta";
  const from = env("RESEND_FROM") ?? "staysutra <onboarding@resend.dev>";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, text }),
  });
  if (!response.ok) {
    const detail = await response.text();
    return detail.slice(0, 280) || `Resend ${response.status}`;
  }
  return null;
}

function letter(input: FulfillInput) {
  const messages = copy.es.messageSet
    .map((message) => `${message.title}\n${message.body(input.house, input.wifi, input.password)}`)
    .join("\n\n");
  return [
    `staysutra · ${input.id}`,
    "",
    input.house,
    input.city,
    "",
    `La red: ${input.wifi}`,
    `Contraseña: ${input.password}`,
    "",
    messages,
  ].join("\n");
}

async function gelatoDraft(input: FulfillInput, origin: string) {
  const key = env("GELATO_API_KEY");
  if (!key) return { id: null, note: "GELATO_API_KEY em falta" };
  const token = sealCard({
    house: input.house,
    city: input.city,
    wifi: input.wifi,
    password: input.password,
    look: input.look,
  });
  if (!token) return { id: null, note: "Não foi possível fechar o PDF." };
  const { firstName, lastName } = splitName(input.recipient);
  const response = await fetch("https://order.gelatoapis.com/v4/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": key,
    },
    body: JSON.stringify({
      orderType: "draft",
      orderReferenceId: input.id,
      customerReferenceId: input.email,
      currency: "EUR",
      shipmentMethodUid: "normal",
      items: [
        {
          itemReferenceId: `${input.id}-pack`,
          productUid: env("GELATO_PRODUCT_UID") ?? DEFAULT_PRODUCT,
          files: [{ type: "default", url: `${origin}/api/print/${token}` }],
          quantity: packQuantity(input.items),
        },
      ],
      shippingAddress: {
        firstName,
        lastName,
        addressLine1: input.address,
        city: input.city,
        postCode: input.postcode,
        country: "ES",
        email: input.email,
        phone: input.phone || undefined,
      },
    }),
  });
  const body = (await response.json().catch(() => null)) as { id?: string; message?: string } | null;
  if (!response.ok) {
    return { id: null, note: body?.message || `Gelato ${response.status}` };
  }
  return { id: body?.id ?? null, note: null };
}

export async function fulfill(input: FulfillInput): Promise<FulfillResult> {
  const notes: string[] = [];
  let gelatoId: string | null = null;
  let gelatoNote: string | null = null;

  if (packQuantity(input.items) > 0) {
    const origin = siteOrigin(input.origin);
    if (!origin) {
      gelatoNote = "Origem do site inválida.";
    } else {
      const draft = await gelatoDraft(input, origin);
      gelatoId = draft.id;
      gelatoNote = draft.note;
    }
  }

  const customer = await sendMail(
    input.email,
    `staysutra · ${input.house}`,
    letter(input),
  );
  if (customer) notes.push(customer);

  const notify = env("NOTIFY_EMAIL");
  if (notify) {
    const owner = await sendMail(
      notify,
      `Pedido ${input.id} · ${input.house}`,
      [
        letter(input),
        "",
        input.address ? `Pack: ${input.recipient}, ${input.address}, ${input.postcode} ${input.city}` : "Sem pack.",
        gelatoId ? `Rascunho Gelato: ${gelatoId}` : gelatoNote ? `Gelato: ${gelatoNote}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );
    if (owner) notes.push(owner);
  } else {
    notes.push("NOTIFY_EMAIL em falta");
  }

  return {
    gelatoId,
    gelatoNote,
    mailNote: notes.length > 0 ? notes.join(" · ") : null,
  };
}
