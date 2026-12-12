import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PieceId } from "@/lib/catalog";
import { pieceById } from "@/lib/catalog";
import type { LookId } from "@/lib/looks";
import type { Lang } from "@/lib/copy";

export type Line = { id: PieceId; qty: number };

export type HouseOrder = {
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
  gelatoId: string | null;
  gelatoNote: string | null;
  mailNote: string | null;
  look: LookId;
};

type Shop = {
  lang: Lang;
  look: LookId;
  lines: Line[];
  order: HouseOrder | null;
  setLang: (lang: Lang) => void;
  setLook: (look: LookId) => void;
  add: (id: PieceId) => void;
  setQty: (id: PieceId, qty: number) => void;
  remove: (id: PieceId) => void;
  clear: () => void;
  place: (order: HouseOrder) => void;
};

export const useShop = create<Shop>()(
  persist(
    (set) => ({
      lang: "es",
      look: "papel",
      lines: [],
      order: null,
      setLang: (lang) => set({ lang }),
      setLook: (look) => set({ look }),
      add: (id) =>
        set((state) => {
          const found = state.lines.find((line) => line.id === id);
          if (found) {
            return {
              lines: state.lines.map((line) =>
                line.id === id ? { ...line, qty: Math.min(9, line.qty + 1) } : line,
              ),
            };
          }
          return { lines: [...state.lines, { id, qty: 1 }] };
        }),
      setQty: (id, qty) =>
        set((state) => ({
          lines: state.lines.map((line) =>
            line.id === id ? { ...line, qty: Math.max(1, Math.min(9, qty)) } : line,
          ),
        })),
      remove: (id) => set((state) => ({ lines: state.lines.filter((line) => line.id !== id) })),
      clear: () => set({ lines: [] }),
      place: (order) => set({ order, lines: [] }),
    }),
    { name: "staysutra", skipHydration: true },
  ),
);

export function cartCount(lines: Line[]) {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

export function cartTotal(lines: Line[]) {
  return lines.reduce((sum, line) => sum + (pieceById(line.id)?.cents ?? 0) * line.qty, 0);
}

export function needsAddress(lines: Line[]) {
  return lines.some((line) => line.id === "acrilico" || line.id === "madera");
}
