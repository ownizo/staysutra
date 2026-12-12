export type LookId = "papel" | "noche";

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
    es: "Letra negra",
    en: "Black letter",
    note: {
      es: "Letra negra sobre claro. En la madera, el fondo es el abedul.",
      en: "Black letter on a light ground. On wood, the ground is the birch.",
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
    note: {
      es: "En el acrílico, letra crema. En la madera, la letra no se imprime: es el abedul.",
      en: "On acrylic, cream lettering. On wood, the letter is not printed: it is the birch.",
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
