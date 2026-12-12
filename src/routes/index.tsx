import { createFileRoute, Link } from "@tanstack/react-router";
import { HouseBook } from "@/components/book";
import { Frame, useReadyShop } from "@/components/frame";
import { LookSwitch, useLookId } from "@/components/looks";
import { formatEuro, pieces } from "@/lib/catalog";
import { copy } from "@/lib/copy";
import { useShop } from "@/lib/store";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const { lang } = useReadyShop();
  const add = useShop((s) => s.add);
  const t = copy[lang];
  const look = useLookId();
  const sample = {
    house: t.sampleHouse,
    city: t.sampleCity,
    wifi: t.sampleWifi,
    password: t.samplePass,
  };

  return (
    <Frame>
      <main>
        <section className="mx-auto grid max-w-5xl items-end gap-10 px-5 py-12 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="font-serif text-5xl leading-none tracking-tight text-ink md:text-6xl">
              {t.heroTitle}
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink">{t.heroLead}</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">{t.heroNote}</p>
            <LookSwitch />
          </div>
          <HouseBook copy={t} house={sample} look={look} />
        </section>

        <section className="mx-auto grid max-w-5xl gap-8 px-5 pb-8 md:grid-cols-3">
          <Link to="/pieza/$id" params={{ id: "acrilico" }}>
            <img
              src={look === "noche" ? "/placas/acrilico-noche.jpg" : "/placas/acrilico.jpg"}
              alt="Placa de acrílico de 4 mm, sujeta a la pared con cuatro tornillos."
              className="w-full"
            />
            <p className="mt-3 font-serif text-2xl">Acrílico</p>
            <p className="text-sm text-mute">4 mm · en la pared</p>
          </Link>
          <Link to="/pieza/$id" params={{ id: "madera" }}>
            <img
              src={look === "noche" ? "/placas/madera-noche.jpg" : "/placas/madera.jpg"}
              alt="Placa de contrachapado de abedul, con el canto de madera a la vista."
              className="w-full"
            />
            <p className="mt-3 font-serif text-2xl">Madera</p>
            <p className="text-sm text-mute">Abedul · el canto se ve</p>
          </Link>
          <Link to="/pieza/$id" params={{ id: "visitas" }}>
            <img
              src={look === "noche" ? "/placas/visitas-noche.jpg" : "/placas/visitas.jpg"}
              alt="Libro de visitas A5, con la espiral de metal a la izquierda."
              className="w-full"
            />
            <p className="mt-3 font-serif text-2xl">Libro de visitas</p>
            <p className="text-sm text-mute">A5 · para escribir</p>
          </Link>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto grid max-w-5xl gap-8 px-5 py-12 md:grid-cols-3">
            <h2 className="font-serif text-2xl md:col-span-3">{t.howTitle}</h2>
            {t.steps.map((step) => (
              <div key={step.n} className="border-t border-line pt-4">
                <p className="text-xs tracking-widest text-mute">{step.n}</p>
                <p className="mt-3 font-serif text-2xl">{step.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-mute">{step.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="piezas" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-5 py-12">
            <h2 className="font-serif text-2xl">{t.catalogue}</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {pieces.map((piece, index) => {
                const text = t.piece[piece.id];
                return (
                  <li key={piece.id} className="grid gap-4 py-6 md:grid-cols-[4rem_1fr_auto] md:items-center">
                    <p className="text-xs tracking-widest text-mute">0{index + 1}</p>
                    <div>
                      <Link to="/pieza/$id" params={{ id: piece.id }} className="font-serif text-3xl text-ink">
                        {text.name}
                      </Link>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-mute">{text.summary}</p>
                      <p className="mt-1 text-xs tracking-widest text-mute">{text.kicker}</p>
                    </div>
                    <div className="flex items-center gap-4 md:flex-col md:items-end">
                      <p className="font-serif text-2xl tabular-nums">{formatEuro(piece.cents, lang)}</p>
                      <button
                        type="button"
                        onClick={() => add(piece.id)}
                        className="min-h-11 bg-olive px-4 text-sm text-paper"
                      >
                        {t.add}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
    </Frame>
  );
}
