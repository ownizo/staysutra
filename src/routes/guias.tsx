import { createFileRoute, Link } from "@tanstack/react-router";
import { Frame, useReadyShop } from "@/components/frame";
import { guides } from "@/lib/guides";

export const Route = createFileRoute("/guias")({
  head: () => ({
    meta: [
      { title: "Guías — staysutra" },
      {
        name: "description",
        content:
          "Qué poner en el libro de bienvenida, la tarjeta del wifi y la basura, para viviendas turísticas en España.",
      },
    ],
  }),
  component: Guides,
});

function Guides() {
  const { lang } = useReadyShop();
  return (
    <Frame>
      <main className="mx-auto max-w-2xl px-5 py-12">
        <h1 className="font-serif text-5xl tracking-tight">{lang === "es" ? "Guías" : "Guides"}</h1>
        <p className="mt-4 text-sm leading-relaxed text-mute">
          {lang === "es"
            ? "Lo que el huésped lee, y lo que no hace falta escribir."
            : "What the guest reads, and what does not need writing."}
        </p>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {guides.map((guide) => (
            <li key={guide.slug} className="py-6">
              <Link to="/guias/$slug" params={{ slug: guide.slug }} className="font-serif text-3xl">
                {guide[lang].title}
              </Link>
              <p className="mt-2 text-sm leading-relaxed text-mute">{guide[lang].description}</p>
            </li>
          ))}
        </ul>
      </main>
    </Frame>
  );
}
