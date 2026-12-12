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
  material?: "acrilico" | "madera";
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

const PRODUCTS = {
  acrilico: "acrylic_8x12-inch-200x300-mm_4-mm_4-0_ver",
  madera: "wood_200x300-mm-8x12-inch_lined-plywood_10-mm_hor-grain_4-0_ver",
} as const;

function env(name: string) {
  const value = process.env[name]?.trim();
  return value || undefined;
}

function physicalLines(items: Line[]) {
  return items.filter((line): line is Line & { id: "acrilico" | "madera" } => line.id === "acrilico" || line.id === "madera");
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
  const wood = card.material === "madera" && card.look !== "noche";
  const pdf = await PDFDocument.create();
  const mm = 72 / 25.4;
  const width = 200 * mm;
  const height = 300 * mm;
  const page = pdf.addPage([width, height]);
  const serif = await pdf.embedFont(StandardFonts.TimesRoman);
  const sans = await pdf.embedFont(StandardFonts.Helvetica);
  const ground = wood ? rgb(1, 1, 1) : paint(tone.paper);
  const ink = wood ? rgb(0.16, 0.11, 0.07) : paint(tone.ink);
  const mute = wood ? rgb(0.45, 0.34, 0.24) : paint(tone.mute);
  const rule = wood ? rgb(0.55, 0.27, 0.16) : paint(tone.rule);
  page.drawRectangle({ x: 0, y: 0, width, height, color: ground });
  page.drawRectangle({ x: 48, y: height - 70, width: 36, height: 1.4, color: rule });
  page.drawText("staysutra", { x: 48, y: height - 100, size: 16, font: serif, color: ink });
  page.drawText(inkText(card.city, 18), { x: width - 160, y: height - 98, size: 12, font: sans, color: mute });
  page.drawText(inkText(card.house, 18), { x: 48, y: height - 170, size: 36, font: serif, color: ink });
  page.drawText("LA RED", { x: 48, y: height - 230, size: 9, font: sans, color: mute });
  page.drawText(inkText(card.wifi), { x: 48, y: height - 256, size: 18, font: sans, color: ink });
  page.drawText(inkText(card.password), { x: 48, y: height - 280, size: 18, font: sans, color: ink });
  page.drawText("LA SALIDA", { x: 48, y: height - 340, size: 9, font: sans, color: mute });
  page.drawText("Antes de las 11. Luces apagadas. Llaves sobre la mesa.", {
    x: 48,
    y: height - 366,
    size: 13,
    font: sans,
    color: ink,
  });
  page.drawText("LA BASURA", { x: 48, y: height - 426, size: 9, font: sans, color: mute });
  page.drawText("Envases al amarillo. El resto al gris. El vidrio al verde.", {
    x: 48,
    y: height - 452,
    size: 13,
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
  const physical = physicalLines(input.items);
  const items = [];
  for (const line of physical) {
    const token = sealCard({
      house: input.house,
      city: input.city,
      wifi: input.wifi,
      password: input.password,
      look: input.look,
      material: line.id,
    });
    if (!token) return { id: null, note: "Não foi possível fechar o PDF." };
    items.push({
      itemReferenceId: `${input.id}-${line.id}`,
      productUid: PRODUCTS[line.id],
      files: [{ type: "default", url: `${origin}/api/print/${token}` }],
      quantity: Math.max(1, Math.min(9, line.qty)),
    });
  }
  const { firstName, lastName } = splitName(input.recipient);
  const response = await fetch("https://order.gelatoapis.com/v4/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": key,
      "User-Agent": "staysutra",
    },
    body: JSON.stringify({
      orderType: "draft",
      orderReferenceId: input.id,
      customerReferenceId: input.email,
      currency: "EUR",
      shipmentMethodUid: "normal",
      items,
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

  if (physicalLines(input.items).length > 0) {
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
        input.address ? `Placa: ${input.recipient}, ${input.address}, ${input.postcode} ${input.city}` : "Sem placa.",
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
