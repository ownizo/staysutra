import { createFileRoute, Link } from "@tanstack/react-router";
import { Frame, langParams, useLang } from "@/components/frame";
import type { Lang } from "@/lib/copy";
import { guides, guideText } from "@/lib/guides";
import { alternateLinks, isLang } from "@/lib/markets";

const heads: Record<Lang, { title: string; lead: string }> = {
  es: { title: "Guías", lead: "Lo que el huésped lee, y lo que no hace falta escribir." },
  en: { title: "Guides", lead: "What the guest reads, and what does not need writing." },
  de: { title: "Ratgeber", lead: "Was der Gast liest, und was nicht geschrieben werden muss." },
  it: { title: "Guide", lead: "Quello che l'ospite legge, e quello che non serve scrivere." },
  nl: { title: "Gidsen", lead: "Wat de gast leest, en wat niet opgeschreven hoeft te worden." },
  pl: { title: "Poradniki", lead: "To, co czyta gość, i to, czego nie trzeba pisać." },
  fr: { title: "Guides", lead: "Ce que le voyageur lit, et ce qu'il n'est pas utile d'écrire." },
};

export const Route = createFileRoute("/{-$lang}/guias/")({
  head: ({ params }) => {
    const lang = isLang(params.lang) ? params.lang : "es";
    const head = heads[lang];
    return {
      meta: [
        { title: `${head.title} — staysutra` },
        { name: "description", content: head.lead },
      ],
      links: alternateLinks("/guias"),
    };
  },
  component: Guides,
});

function Guides() {
  const lang = useLang();
  const head = heads[lang];
  return (
    <Frame>
      <main className="mx-auto max-w-2xl px-5 py-12">
        <h1 className="font-serif text-5xl tracking-tight">{head.title}</h1>
        <p className="mt-4 text-sm leading-relaxed text-mute">{head.lead}</p>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {guides.map((guide) => {
            const text = guideText(guide, lang);
            return (
              <li key={guide.slug} className="py-6">
                <Link to="/{-$lang}/guias/$slug" params={{ ...langParams(lang), slug: guide.slug }} className="font-serif text-3xl">
                  {text.title}
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-mute">{text.description}</p>
              </li>
            );
          })}
        </ul>
      </main>
    </Frame>
  );
}
