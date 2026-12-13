import type { Lang } from "@/lib/copy";
import { moreGuides } from "@/lib/guides-rest";
import { deGuides } from "@/lib/i18n/guides-de";
import { frGuides } from "@/lib/i18n/guides-fr";
import { itGuides } from "@/lib/i18n/guides-it";
import { nlGuides } from "@/lib/i18n/guides-nl";
import { plGuides } from "@/lib/i18n/guides-pl";

export type GuideText = { title: string; description: string; paragraphs: string[] };

export type Guide = {
  slug: string;
  es: GuideText;
  en: GuideText;
};

export const guides: Guide[] = [
  {
    slug: "libro-bienvenida-airbnb",
    es: {
      title: "Qué poner en el libro de bienvenida de un Airbnb",
      description:
        "El huésped no lee un manual. Lee la red, la salida y la basura. El resto sobra.",
      paragraphs: [
        "Un libro de bienvenida no es un folleto de la ciudad. El huésped ya tiene el mapa en el teléfono. Lo que no tiene, y pregunta a las once de la noche, es el nombre de la red, la hora de salida y qué contenedor toca.",
        "Con eso basta para la primera página. El nombre de la casa, grande. Debajo, la red y la contraseña, en un cuerpo que se lea de pie. No hace falta un código QR si la contraseña cabe en una línea.",
        "La segunda página es la salida. Una hora, no un párrafo. Luces, ventanas, llaves. Si la casa tiene una norma de verdad, una, esa va aquí. Diez normas no se leen.",
        "La basura va aparte, porque en España cambia de calle en calle. Amarillo, gris, verde. Si el contenedor está a la vuelta y no en el portal, dilo. Esa es la frase que evita el mensaje de las ocho de la mañana.",
        "El horno, la lavadora y el aire acondicionado solo entran si se usan distinto de como parece. Si el botón es el botón, no lo expliques. El libro se escribe una vez, con el nombre de la casa, y se deja sobre la mesa.",
      ],
    },
    en: {
      title: "What to put in an Airbnb welcome book",
      description: "The guest does not read a manual. They read the network, checkout and the bins.",
      paragraphs: [
        "A welcome book is not a city brochure. The guest already has a map. What they do not have, and ask at eleven at night, is the network name, checkout time and which bin is which.",
        "That is enough for the first page. The house name, large. Under it, the network and the password, in a size you can read standing up. A QR code is unnecessary if the password fits on one line.",
        "The next page is checkout. A time, not a paragraph. Lights, windows, keys. If the house has one real rule, it goes here. Ten rules do not get read.",
        "Bins sit on their own page, because in Spain they change from street to street. Yellow, grey, green. If the bin is around the corner and not at the door, say so. That is the sentence that stops the eight-in-the-morning message.",
        "The oven, the washer and the air conditioning only belong in the book if they work unlike they look. If the button is the button, do not explain it. The book is written once, with the house name, and left on the table.",
      ],
    },
  },
  {
    slug: "tarjeta-wifi",
    es: {
      title: "La tarjeta del wifi, y dónde dejarla",
      description: "Una hoja junto al libro. El nombre de la red y la contraseña, nada más.",
      paragraphs: [
        "La contraseña en el chat se pierde. El huésped cambia de teléfono, la conversación se archiva y a la noche siguiente vuelve a preguntar. La tarjeta no se archiva: está en la mesa.",
        "Dos líneas bastan. El nombre de la red y la contraseña. El nombre de la casa, pequeño, para que no se lleve la hoja a otro piso. staysutra imprime eso y nada más.",
        "Déjala donde se suelta la maleta, no en un cajón. Al lado del libro, no detrás del televisor. Si hay una segunda, en la nevera no: se moja y no se lee.",
        "No pongas el teléfono de urgencia en la misma hoja si no quieres que te llamen por la contraseña. La red es la red. El resto, si hace falta, está en el libro.",
      ],
    },
    en: {
      title: "The wifi card, and where to leave it",
      description: "One sheet next to the book. The network name and the password, nothing else.",
      paragraphs: [
        "A password in the chat gets lost. The guest changes phones, the thread is archived, and the next night they ask again. The card is not archived. It is on the table.",
        "Two lines are enough. The network name and the password. The house name, small, so the sheet is not carried to another flat. staysutra prints that and nothing else.",
        "Leave it where the suitcase is dropped, not in a drawer. Next to the book, not behind the television. A second copy does not belong on the fridge: it gets wet and cannot be read.",
        "Do not put an emergency number on the same sheet if you do not want a call about the password. The network is the network. The rest, if it is needed, is in the book.",
      ],
    },
  },
  {
    slug: "reciclaje-huesped",
    es: {
      title: "Cómo explicar la basura al huésped en España",
      description: "Amarillo, gris y verde. Una frase por contenedor. El resto no se lee.",
      paragraphs: [
        "El huésped no conoce el municipio. Sabe, como mucho, que hay colores. Si la hoja dice «separe según la normativa local», no separa. Si dice «envases al amarillo, el resto al gris, el vidrio al verde», sí.",
        "Añade una sola indicación de lugar si el contenedor no se ve desde el portal. «Al final de la calle, a la izquierda» vale más que un plano.",
        "El orgánico, el aceite y los muebles no caben en la tarjeta. Si la casa los necesita, van en el libro, en una línea. La tarjeta es lo que se mira con la bolsa en la mano.",
        "No cambies el texto cada temporada. Cámbialo si el ayuntamiento cambia el color. Mientras tanto, la misma frase sirve para todas las estancias.",
      ],
    },
    en: {
      title: "How to explain the bins to a guest in Spain",
      description: "Yellow, grey and green. One sentence per bin. The rest is not read.",
      paragraphs: [
        "The guest does not know the town. They know, at most, that there are colours. If the sheet says “sort according to local rules”, they do not sort. If it says “packaging in the yellow, the rest in the grey, glass in the green”, they do.",
        "Add one place only if the bin cannot be seen from the door. “At the end of the street, on the left” is worth more than a map.",
        "Food waste, oil and furniture do not fit on the card. If the house needs them, they go in the book, on one line. The card is what gets read with the bag in hand.",
        "Do not change the text every season. Change it if the council changes the colour. Until then, the same sentence works for every stay.",
      ],
    },
  },
  ...moreGuides,
];

export function guideBySlug(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

const extra: Partial<Record<Lang, Record<string, GuideText>>> = {};

export function registerGuides(lang: Lang, texts: Record<string, GuideText>) {
  extra[lang] = texts;
}

registerGuides("de", deGuides);
registerGuides("it", itGuides);
registerGuides("nl", nlGuides);
registerGuides("pl", plGuides);
registerGuides("fr", frGuides);

export function guideText(guide: Guide, lang: Lang) {
  if (lang === "es" || lang === "en") return guide[lang];
  return extra[lang]?.[guide.slug] ?? guide.en;
}
