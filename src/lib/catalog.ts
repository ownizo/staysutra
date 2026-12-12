export type PieceId = "libro" | "pack" | "mensajes" | "casa";

export type Piece = {
  id: PieceId;
  cents: number;
  digital: boolean;
};

export const pieces: Piece[] = [
  { id: "libro", cents: 2900, digital: true },
  { id: "pack", cents: 3600, digital: false },
  { id: "mensajes", cents: 1600, digital: true },
  { id: "casa", cents: 6900, digital: false },
];

export function pieceById(id: string): Piece | undefined {
  return pieces.find((piece) => piece.id === id);
}

export function formatEuro(cents: number, lang: "es" | "en") {
  return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-GB", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}
