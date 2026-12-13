import type { Lang } from "@/lib/copy";

export type LookId = "papel" | "noche";

export type Look = {
  id: LookId;
  note: Record<Lang, string>;
  paper: string;
  ink: string;
  mute: string;
  line: string;
  rule: string;
} & Record<Lang, string>;

export const looks: Look[] = [
  {
    id: "papel",
    es: "Letra negra",
    en: "Black letter",
    de: "Schwarze Schrift",
    it: "Lettera nera",
    nl: "Zwarte letter",
    pl: "Czarna litera",
    fr: "Lettre noire",
    note: {
      es: "Letra negra sobre claro. En la madera, el fondo es el abedul.",
      en: "Black letter on a light ground. On wood, the ground is the birch.",
      de: "Schwarze Schrift auf hell. Auf Holz ist der Grund die Birke.",
      it: "Lettera nera su chiaro. Sul legno, il fondo è la betulla.",
      nl: "Zwarte letter op licht. Op hout is de ondergrond de berk.",
      pl: "Czarna litera na jasnym. Na drewnie tło jest brzozą.",
      fr: "Lettre noire sur clair. Sur le bois, le fond est le bouleau.",
    },
    paper: "#f3efe4",
    ink: "#1a1814",
    mute: "#6e675e",
    line: "#ddd6c8",
    rule: "#1a1814",
  },
  {
    id: "noche",
    es: "Oscura",
    en: "Dark",
    de: "Dunkel",
    it: "Scura",
    nl: "Donker",
    pl: "Ciemna",
    fr: "Sombre",
    note: {
      es: "En el acrílico, letra crema. En la madera, la letra no se imprime: es el abedul.",
      en: "On acrylic, cream lettering. On wood, the letter is not printed: it is the birch.",
      de: "Auf Acryl cremefarbene Schrift. Auf Holz wird die Schrift nicht gedruckt: sie ist die Birke.",
      it: "Sull'acrilico, lettera crema. Sul legno la lettera non si stampa: è la betulla.",
      nl: "Op acryl, crème letter. Op hout wordt de letter niet gedrukt: het is de berk.",
      pl: "Na akrylu kremowa litera. Na drewnie litera się nie drukuje: to brzoza.",
      fr: "Sur l'acrylique, lettre crème. Sur le bois, la lettre n'est pas imprimée : c'est le bouleau.",
    },
    paper: "#1c1b19",
    ink: "#f3efe4",
    mute: "#a39c92",
    line: "#3a3834",
    rule: "#f3efe4",
  },
];

export function lookById(id: string | null | undefined): Look {
  return looks.find((look) => look.id === id) ?? looks[0];
}
