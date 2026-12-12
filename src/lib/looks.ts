export type LookId = "papel" | "noche" | "cal";

export type Look = {
  id: LookId;
  es: string;
  en: string;
  note: { es: string; en: string };
  paper: string;
  ink: string;
  mute: string;
  line: string;
  rule: string;
};

export const looks: Look[] = [
  {
    id: "papel",
    es: "Papel",
    en: "Paper",
    note: { es: "Crema, la de siempre.", en: "Cream, the usual one." },
    paper: "#f3efe4",
    ink: "#1a1814",
    mute: "#6e675e",
    line: "#ddd6c8",
    rule: "#24312b",
  },
  {
    id: "noche",
    es: "Noche",
    en: "Night",
    note: { es: "Oscura, para casas ya oscuras.", en: "Dark, for houses that already are." },
    paper: "#1c1b19",
    ink: "#f3efe4",
    mute: "#a39c92",
    line: "#3a3834",
    rule: "#c4b8a4",
  },
  {
    id: "cal",
    es: "Cal",
    en: "Limewash",
    note: { es: "Blanca, con una línea de barro. La que mejor queda junto al mar.", en: "White, with a clay line. The one that sits best by the sea." },
    paper: "#f7f1e6",
    ink: "#3d241c",
    mute: "#8d6f62",
    line: "#e4d3c4",
    rule: "#b85c38",
  },
];

export function lookById(id: string | null | undefined): Look {
  return looks.find((look) => look.id === id) ?? looks[0];
}
