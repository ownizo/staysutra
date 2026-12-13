import type { PieceId } from "@/lib/catalog";
import type { Lang } from "@/lib/copy";

export const langs = ["es", "en", "de", "it", "nl", "pl", "fr"] as const;

export type Currency = "EUR" | "GBP" | "PLN" | "USD" | "CAD";

export type Country = "ES" | "GB" | "DE" | "IT" | "NL" | "BE" | "PL" | "IE" | "US" | "CA";

type Names = Record<Lang, string>;

export type Market = {
  country: Country;
  currency: Currency;
  vat: number;
  taxRate: string;
  lang: Lang;
  name: Names;
  postcode: RegExp;
  postcodeHint: Record<Lang, string>;
};

const EUR = {
  libro: 900,
  acrilico: 6900,
  madera: 5900,
  visitas: 3900,
} as const;

/** ECB, 11 December 2026: 1 EUR = 0.835 GBP, 4.4675 PLN, 1.082 USD, 1.5524 CAD. Whole units ending in 9. */
const GBP = { libro: 900, acrilico: 6900, madera: 5900, visitas: 3900 } as const;
const PLN = { libro: 3900, acrilico: 30900, madera: 26900, visitas: 17900 } as const;
const USD = { libro: 900, acrilico: 6900, madera: 5900, visitas: 3900 } as const;
/** The guest book ships to Canada from the US, so the postage is higher. */
const CAD = { libro: 900, acrilico: 6900, madera: 5900, visitas: 11900 } as const;

const priceTable: Record<Currency, Record<PieceId, number>> = { EUR, GBP, PLN, USD, CAD };

const IVA = "txr_1UGCZJHFqsWIut8WYdgbBNLt";

const hint = (text: Record<Lang, string>) => text;

export const markets: Market[] = [
  {
    country: "ES",
    currency: "EUR",
    vat: 23,
    taxRate: IVA,
    lang: "es",
    name: { es: "España", en: "Spain", de: "Spanien", it: "Spagna", nl: "Spanje", pl: "Hiszpania", fr: "Espagne" },
    postcode: /^\d{5}$/,
    postcodeHint: hint({
      es: "El código postal español tiene 5 cifras.",
      en: "A Spanish postcode has 5 digits.",
      de: "Eine spanische Postleitzahl hat 5 Ziffern.",
      it: "Il CAP spagnolo ha 5 cifre.",
      nl: "Een Spaanse postcode heeft 5 cijfers.",
      pl: "Hiszpański kod pocztowy ma 5 cyfr.",
      fr: "Un code postal espagnol a 5 chiffres.",
    }),
  },
  {
    country: "GB",
    currency: "GBP",
    vat: 20,
    taxRate: IVA,
    lang: "en",
    name: { es: "Reino Unido", en: "United Kingdom", de: "Vereinigtes Königreich", it: "Regno Unito", nl: "Verenigd Koninkrijk", pl: "Wielka Brytania", fr: "Royaume-Uni" },
    postcode: /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/,
    postcodeHint: hint({
      es: "El código del Reino Unido es como SW1A 1AA.",
      en: "A UK postcode looks like SW1A 1AA.",
      de: "Eine britische Postleitzahl sieht aus wie SW1A 1AA.",
      it: "Un CAP britannico è come SW1A 1AA.",
      nl: "Een Britse postcode ziet eruit als SW1A 1AA.",
      pl: "Brytyjski kod wygląda jak SW1A 1AA.",
      fr: "Un code postal britannique ressemble à SW1A 1AA.",
    }),
  },
  {
    country: "DE",
    currency: "EUR",
    vat: 19,
    taxRate: IVA,
    lang: "de",
    name: { es: "Alemania", en: "Germany", de: "Deutschland", it: "Germania", nl: "Duitsland", pl: "Niemcy", fr: "Allemagne" },
    postcode: /^\d{5}$/,
    postcodeHint: hint({
      es: "El código postal alemán tiene 5 cifras.",
      en: "A German postcode has 5 digits.",
      de: "Eine deutsche Postleitzahl hat 5 Ziffern.",
      it: "Il CAP tedesco ha 5 cifre.",
      nl: "Een Duitse postcode heeft 5 cijfers.",
      pl: "Niemiecki kod pocztowy ma 5 cyfr.",
      fr: "Un code postal allemand a 5 chiffres.",
    }),
  },
  {
    country: "IT",
    currency: "EUR",
    vat: 22,
    taxRate: IVA,
    lang: "it",
    name: { es: "Italia", en: "Italy", de: "Italien", it: "Italia", nl: "Italië", pl: "Włochy", fr: "Italie" },
    postcode: /^\d{5}$/,
    postcodeHint: hint({
      es: "El código postal italiano tiene 5 cifras.",
      en: "An Italian postcode has 5 digits.",
      de: "Eine italienische Postleitzahl hat 5 Ziffern.",
      it: "Il CAP italiano ha 5 cifre.",
      nl: "Een Italiaanse postcode heeft 5 cijfers.",
      pl: "Włoski kod pocztowy ma 5 cyfr.",
      fr: "Un code postal italien a 5 chiffres.",
    }),
  },
  {
    country: "NL",
    currency: "EUR",
    vat: 21,
    taxRate: IVA,
    lang: "nl",
    name: { es: "Países Bajos", en: "Netherlands", de: "Niederlande", it: "Paesi Bassi", nl: "Nederland", pl: "Holandia", fr: "Pays-Bas" },
    postcode: /^\d{4}\s?[A-Za-z]{2}$/,
    postcodeHint: hint({
      es: "El código neerlandés es como 1012 AB.",
      en: "A Dutch postcode looks like 1012 AB.",
      de: "Eine niederländische Postleitzahl sieht aus wie 1012 AB.",
      it: "Un CAP olandese è come 1012 AB.",
      nl: "Een Nederlandse postcode ziet eruit als 1012 AB.",
      pl: "Holenderski kod wygląda jak 1012 AB.",
      fr: "Un code postal néerlandais ressemble à 1012 AB.",
    }),
  },
  {
    country: "BE",
    currency: "EUR",
    vat: 21,
    taxRate: IVA,
    lang: "nl",
    name: { es: "Bélgica", en: "Belgium", de: "Belgien", it: "Belgio", nl: "België", pl: "Belgia", fr: "Belgique" },
    postcode: /^\d{4}$/,
    postcodeHint: hint({
      es: "El código belga tiene 4 cifras.",
      en: "A Belgian postcode has 4 digits.",
      de: "Eine belgische Postleitzahl hat 4 Ziffern.",
      it: "Il CAP belga ha 4 cifre.",
      nl: "Een Belgische postcode heeft 4 cijfers.",
      pl: "Belgijski kod pocztowy ma 4 cyfry.",
      fr: "Un code postal belge a 4 chiffres.",
    }),
  },
  {
    country: "PL",
    currency: "PLN",
    vat: 23,
    taxRate: IVA,
    lang: "pl",
    name: { es: "Polonia", en: "Poland", de: "Polen", it: "Polonia", nl: "Polen", pl: "Polska", fr: "Pologne" },
    postcode: /^\d{2}-?\d{3}$/,
    postcodeHint: hint({
      es: "El código polaco es como 00-001.",
      en: "A Polish postcode looks like 00-001.",
      de: "Eine polnische Postleitzahl sieht aus wie 00-001.",
      it: "Un CAP polacco è come 00-001.",
      nl: "Een Poolse postcode ziet eruit als 00-001.",
      pl: "Polski kod pocztowy wygląda jak 00-001.",
      fr: "Un code postal polonais ressemble à 00-001.",
    }),
  },
  {
    country: "IE",
    currency: "EUR",
    vat: 23,
    taxRate: IVA,
    lang: "en",
    name: { es: "Irlanda", en: "Ireland", de: "Irland", it: "Irlanda", nl: "Ierland", pl: "Irlandia", fr: "Irlande" },
    postcode: /^[A-Za-z0-9]{3}\s?[A-Za-z0-9]{4}$/,
    postcodeHint: hint({
      es: "El código irlandés es como D02 AF30.",
      en: "An Irish Eircode looks like D02 AF30.",
      de: "Ein irischer Eircode sieht aus wie D02 AF30.",
      it: "Un Eircode irlandese è come D02 AF30.",
      nl: "Een Ierse Eircode ziet eruit als D02 AF30.",
      pl: "Irlandzki Eircode wygląda jak D02 AF30.",
      fr: "Un Eircode irlandais ressemble à D02 AF30.",
    }),
  },
  {
    country: "US",
    currency: "USD",
    vat: 0,
    taxRate: "",
    lang: "en",
    name: {
      es: "Estados Unidos",
      en: "United States",
      de: "Vereinigte Staaten",
      it: "Stati Uniti",
      nl: "Verenigde Staten",
      pl: "Stany Zjednoczone",
      fr: "États-Unis",
    },
    postcode: /^\d{5}(-\d{4})?$/,
    postcodeHint: hint({
      es: "El código de Estados Unidos tiene 5 cifras, como 10001.",
      en: "A US ZIP code has 5 digits, like 10001.",
      de: "Eine US-Postleitzahl hat 5 Ziffern, wie 10001.",
      it: "Uno ZIP americano ha 5 cifre, come 10001.",
      nl: "Een Amerikaanse postcode heeft 5 cijfers, zoals 10001.",
      pl: "Amerykański kod ma 5 cyfr, jak 10001.",
      fr: "Un code postal américain a 5 chiffres, comme 10001.",
    }),
  },
  {
    country: "CA",
    currency: "CAD",
    vat: 5,
    taxRate: "",
    lang: "en",
    name: {
      es: "Canadá",
      en: "Canada",
      de: "Kanada",
      it: "Canada",
      nl: "Canada",
      pl: "Kanada",
      fr: "Canada",
    },
    postcode: /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] ?\d[ABCEGHJ-NPRSTV-Z]\d$/i,
    postcodeHint: hint({
      es: "El código de Canadá es como M5V 2T6.",
      en: "A Canadian postcode looks like M5V 2T6.",
      de: "Eine kanadische Postleitzahl sieht aus wie M5V 2T6.",
      it: "Un CAP canadese è come M5V 2T6.",
      nl: "Een Canadese postcode ziet eruit als M5V 2T6.",
      pl: "Kanadyjski kod wygląda jak M5V 2T6.",
      fr: "Un code postal canadien ressemble à M5V 2T6.",
    }),
  },
];

export function isLang(value: string | undefined | null): value is Lang {
  return langs.includes(value as Lang);
}

export function isCountry(value: string | undefined | null): value is Country {
  return markets.some((market) => market.country === value);
}

export function marketByCountry(country: string | undefined | null): Market {
  return markets.find((market) => market.country === country) ?? markets[0];
}

export function priceOf(id: PieceId, country: string | undefined | null) {
  const market = marketByCountry(country);
  return priceTable[market.currency][id];
}

const locale: Record<Lang, string> = {
  es: "es-ES",
  en: "en-GB",
  de: "de-DE",
  it: "it-IT",
  nl: "nl-NL",
  pl: "pl-PL",
  fr: "fr-BE",
};

export function formatMoney(cents: number, country: string | undefined | null, lang: Lang) {
  const market = marketByCountry(country);
  return new Intl.NumberFormat(locale[lang], {
    style: "currency",
    currency: market.currency,
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

const vatLine: Record<Lang, (rate: number, place: string) => string> = {
  es: (rate, place) => `IVA ${rate}% incluido. Envío a ${place}.`,
  en: (rate, place) => `${rate}% VAT included. Shipping to ${place}.`,
  de: (rate, place) => `${rate} % MwSt. enthalten. Versand nach ${place}.`,
  it: (rate, place) => `IVA ${rate}% inclusa. Spedizione in ${place}.`,
  nl: (rate, place) => `${rate}% btw inbegrepen. Verzending naar ${place}.`,
  pl: (rate, place) => `VAT ${rate}% w cenie. Wysyłka do: ${place}.`,
  fr: (rate, place) => `TVA ${rate} % incluse. Envoi vers ${place}.`,
};

export function shippingNote(country: string | undefined | null, lang: Lang) {
  const market = marketByCountry(country);
  return vatLine[lang](market.vat, market.name[lang]);
}

export function langPrefix(lang: Lang) {
  return lang === "es" ? undefined : lang;
}

export function localizedPath(lang: Lang, path: string) {
  const bare = path.replace(/^\/(en|de|it|nl|pl|fr)(?=\/|$)/, "") || "/";
  if (lang === "es") return bare;
  return bare === "/" ? `/${lang}` : `/${lang}${bare}`;
}

export function alternateLinks(path: string) {
  const links: { rel: "alternate"; hrefLang: string; href: string }[] = langs.map((lang) => ({
    rel: "alternate",
    hrefLang: lang,
    href: `https://staysutra.com${localizedPath(lang, path)}`,
  }));
  links.push({
    rel: "alternate",
    hrefLang: "x-default",
    href: `https://staysutra.com${localizedPath("es", path)}`,
  });
  return links;
}

export const langLabel: Record<Lang, string> = {
  es: "Español",
  en: "English",
  de: "Deutsch",
  it: "Italiano",
  nl: "Nederlands",
  pl: "Polski",
  fr: "Français",
};
