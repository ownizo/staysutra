import { Frame, useReadyShop } from "@/components/frame";
import { legalPage } from "@/lib/legal";

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { lang } = useReadyShop();
  const page = legalPage(kind, lang);
  return (
    <Frame>
      <main className="mx-auto max-w-2xl px-5 py-12">
        <h1 className="font-serif text-5xl tracking-tight">{page.title}</h1>
        <p className="mt-4 text-sm leading-relaxed text-mute">{page.lead}</p>
        <div className="mt-10 grid gap-8">
          {page.blocks.map((block) => (
            <section key={block.h}>
              <h2 className="font-serif text-2xl">{block.h}</h2>
              {block.p.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
    </Frame>
  );
}
