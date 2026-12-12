import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Frame, useReadyShop } from "@/components/frame";
import { guideBySlug } from "@/lib/guides";

export const Route = createFileRoute("/guias/$slug")({
  loader: ({ params }) => {
    const guide = guideBySlug(params.slug);
    if (!guide) throw notFound();
    return { slug: guide.slug };
  },
  head: ({ loaderData }) => {
    const guide = guideBySlug(loaderData?.slug ?? "");
    return {
      meta: [
        { title: guide ? `${guide.es.title} — staysutra` : "staysutra" },
        { name: "description", content: guide?.es.description ?? "" },
      ],
    };
  },
  component: GuidePage,
});

function GuidePage() {
  const { slug } = Route.useLoaderData();
  const { lang } = useReadyShop();
  const guide = guideBySlug(slug);
  if (!guide) return null;
  const text = guide[lang];
  return (
    <Frame>
      <main className="mx-auto max-w-2xl px-5 py-12">
        <Link to="/guias" className="text-sm text-mute">
          {lang === "es" ? "Guías" : "Guides"}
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
