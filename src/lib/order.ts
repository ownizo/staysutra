import { createServerFn } from "@tanstack/react-start";
import type { Line } from "@/lib/store";
import type { LookId } from "@/lib/looks";

export type OrderRequest = {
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

export const startCheckout = createServerFn({ method: "POST" })
  .validator((data: OrderRequest) => data)
  .handler(async ({ data }) => {
    const { beginCheckout } = await import("./stripe.server");
    return beginCheckout(data);
  });

export const confirmCheckout = createServerFn({ method: "POST" })
  .validator((data: { sessionId: string }) => data)
  .handler(async ({ data }) => {
    const { finishCheckout } = await import("./stripe.server");
    return finishCheckout(data.sessionId);
  });
