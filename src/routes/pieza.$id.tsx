import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { HouseBook } from "@/components/book";
import { Frame, useReadyShop } from "@/components/frame";
import { LookSwitch, useLookId } from "@/components/looks";
import { formatEuro, pieceById, type PieceId } from "@/lib/catalog";
import { copy } from "@/lib/copy";
import { useShop } from "@/lib/store";

export const Route = createFileRoute("/pieza/$id")({
  loader: ({ params }) => {
    const piece = pieceById(params.id);
    if (!piece) throw notFound();
    return { id: piece.id };
  },
  component: PiecePage,
});

function PiecePage() {
  const { id } = Route.useLoaderData();
  const { lang } = useReadyShop();
  const look = useLookId();
  const add = useShop((s) => s.add);
  const t = copy[lang];
  const piece = pieceById(id);
  if (!piece) return null;
  const text = t.piece[piece.id as PieceId];
  const sample = {
    house: t.sampleHouse,
    city: t.sampleCity,
    wifi: t.sampleWifi,
    password: t.samplePass,
  };

  return (
    <Frame>
      <main className="mx-auto grid max-w-5xl gap-12 px-5 py-12 md:grid-cols-2">
        <div>
          <Link to="/" hash="piezas" className="text-sm text-mute">
            {t.back}
          </Link>
          <p className="mt-6 text-xs tracking-widest text-mute">{text.kicker}</p>
          <h1 className="mt-3 font-serif text-5xl tracking-tight">{text.name}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">{text.body}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">{text.not}</p>
          <div className="mt-8 flex items-center gap-5">
            <p className="font-serif text-3xl tabular-nums">{formatEuro(piece.cents, lang)}</p>
            <button type="button" onClick={() => add(piece.id)} className="min-h-11 bg-olive px-5 text-sm text-paper">
              {t.add}
            </button>
          </div>
          <LookSwitch />
        </div>
        {piece.id === "acrilico" || piece.id === "madera" ? (
          <img
            src={
              piece.id === "acrilico"
                ? look === "noche"
                  ? "/placas/acrilico-noche.jpg"
                  : "/placas/acrilico.jpg"
                : look === "noche"
                  ? "/placas/madera-noche.jpg"
                  : "/placas/madera.jpg"
            }
            alt={piece.id === "acrilico" ? "Acrílico de 4 mm en la pared" : "Contrachapado de abedul"}
            className="w-full"
          />
        ) : piece.id === "visitas" ? (
          <img
            src={look === "noche" ? "/placas/visitas-noche.jpg" : "/placas/visitas.jpg"}
            alt="Libro de visitas A5 con espiral"
            className="w-full"
          />
        ) : (
          <HouseBook copy={t} house={sample} look={look} />
        )}
      </main>
    </Frame>
  );
}
