import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Frame, langParams, useLang } from "@/components/frame";
import type { Lang } from "@/lib/copy";
import { guideBySlug, guideText } from "@/lib/guides";
import { alternateLinks, isLang } from "@/lib/markets";

const back: Record<Lang, string> = {
  es: "Guías",
  en: "Guides",
  de: "Ratgeber",
  it: "Guide",
  nl: "Gidsen",
  pl: "Poradniki",
  fr: "Guides",
};

export const Route = createFileRoute("/{-$lang}/guias/$slug")({
  loader: ({ params }) => {
    const guide = guideBySlug(params.slug);
    if (!guide) throw notFound();
    return { slug: guide.slug };
  },
  head: ({ loaderData, params }) => {
    const lang = isLang(params.lang) ? params.lang : "es";
    const guide = guideBySlug(loaderData?.slug ?? "");
    const text = guide ? guideText(guide, lang) : null;
    return {
      meta: [
        { title: text ? `${text.title} — staysutra` : "staysutra" },
        { name: "description", content: text?.description ?? "" },
      ],
      links: alternateLinks(`/guias/${guide?.slug ?? ""}`),
    };
  },
  component: GuidePage,
});

function GuidePage() {
  const { slug } = Route.useLoaderData();
  const lang = useLang();
  const guide = guideBySlug(slug);
  if (!guide) return null;
  const text = guideText(guide, lang);
  return (
    <Frame>
      <main className="mx-auto max-w-2xl px-5 py-12">
        <Link to="/{-$lang}/guias" params={langParams(lang)} className="text-sm text-mute">
          {back[lang]}
        </Link>
        <h1 className="mt-6 font-serif text-5xl tracking-tight">{text.title}</h1>
        <div className="mt-8 grid gap-5">
          {text.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </main>
    </Frame>
  );
}
