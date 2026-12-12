import { createServerFn } from "@tanstack/react-start";
import type { Line } from "@/lib/store";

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
};

export const submitOrder = createServerFn({ method: "POST" })
  .validator((data: OrderRequest) => data)
  .handler(async ({ data }) => {
    const { fulfill } = await import("./fulfill.server");
    return fulfill(data);
  });
