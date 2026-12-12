export type PieceId = "libro" | "acrilico" | "madera" | "visitas";

export type Piece = {
  id: PieceId;
  cents: number;
  digital: boolean;
};

export const pieces: Piece[] = [
  { id: "libro", cents: 900, digital: true },
  { id: "acrilico", cents: 6900, digital: false },
  { id: "madera", cents: 5900, digital: false },
  { id: "visitas", cents: 3900, digital: false },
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
