import { formatEuro, pieceById, pieces, type PieceId } from "@/lib/catalog";
import { company } from "@/lib/company";
import { copy } from "@/lib/copy";
import { guideBySlug, guides } from "@/lib/guides";
import { lookById, looks, type LookId } from "@/lib/looks";
import type { Line } from "@/lib/store";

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
      "Lista los productos de staysutra, con precio en euros (IVA incluido), qué es cada uno y a dónde se envía.",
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
      "Sin slug, la lista de guías. Con slug, el texto de esa guía. lang es es o en. Por defecto, es.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string" },
        lang: { type: "string", enum: ["es", "en"] },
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
      "Crea un enlace de Stripe. No cobra. La persona abre el enlace y paga. Hace falta el email, la casa, la ciudad, la red y la contraseña. Si hay placa o libro de visitas, también el nombre, la dirección y el código postal de España.",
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
      euros: formatEuro(piece.cents, "es"),
      digital: piece.digital,
      summary: page.summary,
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
    euros: formatEuro(piece.cents, "es"),
    iva: "23 % incluido",
    digital: piece.digital,
    body: page.body,
    not: page.not,
    versions: looks.map((look) => ({ id: look.id, name: look.es, note: look.note.es })),
    ships: piece.digital ? "PDF y tres textos por correo" : "Solo a una dirección en España",
    url: `https://staysutra.com/pieza/${piece.id}`,
  };
}

function guias(args: Record<string, unknown>) {
  const lang = args.lang === "en" ? "en" : "es";
  const slug = typeof args.slug === "string" ? args.slug : "";
  if (!slug) {
    return guides.map((guide) => ({
      slug: guide.slug,
      title: guide[lang].title,
      url: `https://staysutra.com/guias/${guide.slug}`,
    }));
  }
  const guide = guideBySlug(slug);
  if (!guide) return null;
  const page = guide[lang];
  return { slug, title: page.title, description: page.description, paragraphs: page.paragraphs };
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
  if (physical && (!recipient || !address || !/^\d{5}$/.test(postcode))) {
    return { error: "La placa y el libro de visitas necesitan nombre, dirección y código postal de España, de 5 cifras" };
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
    total: 0,
    origin: "https://staysutra.com",
    look: look as LookId,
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
        serverInfo: { name: "staysutra", version: "1.0.1" },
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
