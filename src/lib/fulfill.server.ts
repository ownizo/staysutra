import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import type { Line } from "@/lib/store";
import { copy } from "@/lib/copy";
import { lookById, type LookId } from "@/lib/looks";
import type { Lang } from "@/lib/copy";
import type { Country } from "@/lib/markets";

export type PrintCard = {
  house: string;
  city: string;
  wifi: string;
  password: string;
  look?: LookId;
  lang?: Lang;
  material?: "acrilico" | "madera" | "visitas";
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
  lang: Lang;
  country: Country;
};

export type FulfillResult = {
  gelatoId: string | null;
  gelatoNote: string | null;
  mailNote: string | null;
};

function inkText(value: string, unicode: boolean, max = 90) {
  const clean = value.replace(/[\u0000-\u001f]/g, "").trim();
  const text = unicode ? clean : clean.replace(/[^\u0000-\u00ff]/g, "");
  return text.slice(0, max);
}

const bookTitle: Record<Lang, string> = {
  es: "Libro de visitas",
  en: "Guest book",
  de: "Gästebuch",
  it: "Libro degli ospiti",
  nl: "Gastenboek",
  pl: "Księga gości",
  fr: "Livre d'or",
};

let fontBytes: { sans: Uint8Array; serif: Uint8Array } | null = null;

async function loadFonts() {
  if (fontBytes) return fontBytes;
  const load = async (name: string) => {
    for (const path of [`${process.cwd()}/public/fonts/${name}`, `/workspace/public/fonts/${name}`]) {
      try {
        return new Uint8Array(await readFile(path));
      } catch {
        // The function bundle may not see public/. The site still serves the file.
      }
    }
    const origin = env("URL") ?? "https://staysutra.com";
    const response = await fetch(`${origin}/fonts/${name}`);
    if (!response.ok) throw new Error(name);
    return new Uint8Array(await response.arrayBuffer());
  };
  fontBytes = { sans: await load("DejaVuSans.ttf"), serif: await load("DejaVuSerif.ttf") };
  return fontBytes;
}

async function embedFonts(pdf: PDFDocument) {
  try {
    const files = await loadFonts();
    pdf.registerFontkit(fontkit);
    return {
      sans: await pdf.embedFont(files.sans, { subset: true }),
      serif: await pdf.embedFont(files.serif, { subset: true }),
      unicode: true,
    };
  } catch {
    return {
      sans: await pdf.embedFont(StandardFonts.Helvetica),
      serif: await pdf.embedFont(StandardFonts.TimesRoman),
      unicode: false,
    };
  }
}

function drawBlock(
  page: PDFPage,
  text: string,
  x: number,
  y: number,
  size: number,
  font: PDFFont,
  color: ReturnType<typeof rgb>,
  maxWidth: number,
) {
  const words = text.split(/\s+/).filter(Boolean);
  let line = "";
  let cursor = y;
  const flush = (value: string) => {
    page.drawText(value, { x, y: cursor, size, font, color });
    cursor -= size + 4;
  };
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > maxWidth && line) {
      flush(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) flush(line);
}

const PRODUCTS = {
  acrilico: "acrylic_8x12-inch-200x300-mm_4-mm_4-0_ver",
  madera: "wood_200x300-mm-8x12-inch_lined-plywood_10-mm_hor-grain_4-0_ver",
  visitas: "wire-o-multi-page-brochures_pf_a5_pt_90-gsm-uncoated_cl_4-4_bt_wire-o-left_cpt_300-gsm-uncoated_ver",
} as const;

const VISITAS_NORTH_AMERICA =
  "wire-o-multi-page-brochures_pf_a5_pt_100-lb-text-uncoated_cl_4-4_bt_wire-o-left_cpt_130-lb-cover-uncoated_ver";

function productUid(id: keyof typeof PRODUCTS, country: Country) {
  if (id === "visitas" && (country === "US" || country === "CA")) return VISITAS_NORTH_AMERICA;
  return PRODUCTS[id];
}

function env(name: string) {
  const value = process.env[name]?.trim();
  return value || undefined;
}

function physicalLines(items: Line[]) {
  return items.filter(
    (line): line is Line & { id: "acrilico" | "madera" | "visitas" } =>
      line.id === "acrilico" || line.id === "madera" || line.id === "visitas",
  );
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
  const lang = card.lang ?? "es";
  const t = copy[lang];
  const wood = card.material === "madera";
  const darkWood = wood && card.look === "noche";
  const pdf = await PDFDocument.create();
  const mm = 72 / 25.4;
  const width = 200 * mm;
  const height = 300 * mm;
  const page = pdf.addPage([width, height]);
  const fonts = await embedFonts(pdf);
  const say = (value: string, max = 90) => inkText(value, fonts.unicode, max);
  const ground = darkWood ? paint(tone.paper) : wood ? rgb(1, 1, 1) : paint(tone.paper);
  const ink = darkWood ? rgb(1, 1, 1) : wood ? paint("#1a1814") : paint(tone.ink);
  const mute = darkWood ? rgb(1, 1, 1) : wood ? paint("#1a1814") : paint(tone.mute);
  const rule = darkWood ? rgb(1, 1, 1) : wood ? paint("#1a1814") : paint(tone.rule);
  page.drawRectangle({ x: 0, y: 0, width, height, color: ground });
  page.drawRectangle({ x: 48, y: height - 70, width: 36, height: 1.4, color: rule });
  page.drawText("staysutra", { x: 48, y: height - 100, size: 16, font: fonts.serif, color: ink });
  page.drawText(say(card.city, 22), { x: width - 180, y: height - 98, size: 12, font: fonts.sans, color: mute });
  page.drawText(say(card.house, 22), { x: 48, y: height - 170, size: 32, font: fonts.serif, color: ink });
  page.drawText(say(t.network, 28), { x: 48, y: height - 230, size: 9, font: fonts.sans, color: mute });
  page.drawText(say(card.wifi), { x: 48, y: height - 256, size: 18, font: fonts.sans, color: ink });
  page.drawText(say(card.password), { x: 48, y: height - 280, size: 18, font: fonts.sans, color: ink });
  page.drawText(say(t.departure, 28), { x: 48, y: height - 340, size: 9, font: fonts.sans, color: mute });
  drawBlock(page, say(t.departureBody, 140), 48, height - 366, 13, fonts.sans, ink, width - 96);
  page.drawText(say(t.waste, 28), { x: 48, y: height - 430, size: 9, font: fonts.sans, color: mute });
  drawBlock(page, say(t.wasteBody, 160), 48, height - 456, 13, fonts.sans, ink, width - 96);
  return pdf.save();
}

export async function bookPdf(card: PrintCard) {
  const tone = lookById(card.look);
  const lang = card.lang ?? "es";
  const pdf = await PDFDocument.create();
  const fonts = await embedFonts(pdf);
  const say = (value: string, max = 90) => inkText(value, fonts.unicode, max);
  const width = 419.53;
  const height = 595.28;
  const paper = paint(tone.paper);
  const ink = paint(tone.ink);
  const mute = paint(tone.mute);
  const cover = (back: boolean) => {
    const page = pdf.addPage([width, height]);
    page.drawRectangle({ x: 0, y: 0, width, height, color: paper });
    page.drawText("staysutra", { x: 40, y: height - 56, size: 12, font: fonts.serif, color: ink });
    if (!back) {
      page.drawText(say(bookTitle[lang], 32), { x: 40, y: height - 220, size: 11, font: fonts.sans, color: mute });
      page.drawText(say(card.house, 22), { x: 40, y: height - 270, size: 28, font: fonts.serif, color: ink });
      page.drawText(say(card.city, 22), { x: 40, y: height - 300, size: 12, font: fonts.sans, color: mute });
    }
  };
  cover(false);
  for (let index = 0; index < 46; index += 1) {
    const page = pdf.addPage([width, height]);
    page.drawRectangle({ x: 0, y: 0, width, height, color: rgb(1, 1, 1) });
    if (index === 0) {
      page.drawText(say(card.house, 28), { x: 40, y: height - 48, size: 14, font: fonts.serif, color: rgb(0.1, 0.1, 0.1) });
    }
    for (let y = 80; y < height - 70; y += 28) {
      page.drawLine({
        start: { x: 40, y },
        end: { x: width - 40, y },
        thickness: 0.4,
        color: rgb(0.82, 0.8, 0.76),
      });
    }
  }
  cover(true);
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
  const t = copy[input.lang];
  const messages = t.messageSet
    .map((message) => `${message.title}\n${message.body(input.house, input.wifi, input.password)}`)
    .join("\n\n");
  return [`staysutra · ${input.id}`, "", input.house, input.city, "", `${t.network}: ${input.wifi}`, `${t.password}: ${input.password}`, "", messages].join("\n");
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
      lang: input.lang,
      material: line.id,
    });
    if (!token) return { id: null, note: "Não foi possível fechar o PDF." };
    items.push({
      itemReferenceId: `${input.id}-${line.id}`,
      productUid: productUid(line.id, input.country),
      files: [{ type: "default", url: `${origin}/api/print/${token}` }],
      quantity: Math.max(1, Math.min(9, line.qty)),
      ...(line.id === "visitas" ? { pageCount: 48 } : {}),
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
      orderType: "order",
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
        country: input.country,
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
