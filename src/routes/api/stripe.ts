import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/stripe")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const { finishCheckout, stripeEvent } = await import("@/lib/stripe.server");
        const payload = await request.text();
        const event = stripeEvent(payload, request.headers.get("stripe-signature"));
        if (!event) return new Response("Invalid signature", { status: 400 });
        const sessionId = event.type === "checkout.session.completed" ? event.data?.object?.id : "";
        if (sessionId) await finishCheckout(sessionId);
        return new Response("ok");
      },
    },
  },
});
