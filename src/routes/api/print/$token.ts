import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/print/$token")({
  server: {
    handlers: {
      GET: async ({ params }: { params: { token: string } }) => {
        const { bookPdf, cardPdf, openCard } = await import("@/lib/fulfill.server");
        const card = openCard(params.token);
        if (!card) return new Response("Not found", { status: 404 });
        const bytes = card.material === "visitas" ? await bookPdf(card) : await cardPdf(card);
        const copy = new Uint8Array(bytes.byteLength);
        copy.set(bytes);
        return new Response(copy.buffer, {
          headers: {
            "Content-Type": "application/pdf",
            "Cache-Control": "private, max-age=300",
          },
        });
      },
    },
  },
});
