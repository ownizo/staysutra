import { formatEuro, pieceById, pieces, type PieceId } from "@/lib/catalog";
import { company } from "@/lib/company";
import { copy } from "@/lib/copy";
import { guideBySlug, guides } from "@/lib/guides";
import { looks } from "@/lib/looks";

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
      "Lista los productos de staysutra, con precio en euros (IVA incluido), qué es cada uno y a dónde se envía. No cobra ni crea pedidos.",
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

function call(name: string, args: Record<string, unknown>) {
  if (name === "catalogo") return catalogo();
  if (name === "pieza") return pieza(String(args.id ?? ""));
  if (name === "guias") return guias(args);
  if (name === "empresa") return company;
  return undefined;
}

export function handleMcp(body: Rpc): Response {
  const id = body.id ?? null;
  if (body.id === undefined) return new Response(null, { status: 202 });
  if (body.method === "initialize") {
    return Response.json({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2025-06-18",
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "staysutra", version: "1.0.0" },
      },
    });
  }
  if (body.method === "ping") return Response.json({ jsonrpc: "2.0", id, result: {} });
  if (body.method === "tools/list") return Response.json({ jsonrpc: "2.0", id, result: { tools } });
  if (body.method === "tools/call") {
    const name = body.params?.name ?? "";
    const args = body.params?.arguments ?? {};
    const value = call(name, args);
    if (value === undefined) return fail(id, -32602, "Herramienta desconocida");
    if (value === null) return fail(id, -32602, "No está");
    return text(id, value);
  }
  return fail(id, -32601, "Method not found");
}
