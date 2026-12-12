import { createFileRoute } from "@tanstack/react-router";

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, accept, mcp-protocol-version, mcp-session-id",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

export const Route = createFileRoute("/api/mcp")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers }),
      POST: async ({ request }: { request: Request }) => {
        const { handleMcp } = await import("@/lib/mcp.server");
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json(
            { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
            { status: 400, headers },
          );
        }
        const response = await handleMcp(body as { id?: string | number | null; method?: string });
        const next = new Headers(response.headers);
        for (const [key, value] of Object.entries(headers)) next.set(key, value);
        return new Response(response.body, { status: response.status, headers: next });
      },
    },
  },
});
