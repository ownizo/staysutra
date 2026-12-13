import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { HouseBook } from "@/components/book";
import { Frame, langParams, useLang } from "@/components/frame";
import { LookSwitch, useLookId } from "@/components/looks";
import { pieceById, type PieceId } from "@/lib/catalog";
import { copy } from "@/lib/copy";
import { alternateLinks, formatMoney, isLang, priceOf } from "@/lib/markets";
import { useShop } from "@/lib/store";

export const Route = createFileRoute("/{-$lang}/pieza/$id")({
  loader: ({ params }) => {
    const piece = pieceById(params.id);
    if (!piece) throw notFound();
    return { id: piece.id };
  },
  head: ({ params, loaderData }) => {
    const lang = isLang(params.lang) ? params.lang : "es";
    const piece = pieceById(loaderData?.id ?? params.id);
    const text = piece ? copy[lang].piece[piece.id] : null;
    return {
      meta: [
        { title: text ? `${text.name} — staysutra` : "staysutra" },
        { name: "description", content: text?.summary ?? "" },
      ],
      links: alternateLinks(`/pieza/${piece?.id ?? ""}`),
    };
  },
  component: PiecePage,
});

function PiecePage() {
  const { id } = Route.useLoaderData();
  const lang = useLang();
  const country = useShop((s) => s.country);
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
  const photo =
    piece.id === "acrilico"
      ? look === "noche"
        ? "/placas/acrilico-noche.jpg"
        : "/placas/acrilico.jpg"
      : piece.id === "madera"
        ? look === "noche"
          ? "/placas/madera-noche.jpg"
          : "/placas/madera.jpg"
        : piece.id === "visitas"
          ? look === "noche"
            ? "/placas/visitas-noche.jpg"
            : "/placas/visitas.jpg"
          : null;

  return (
    <Frame>
      <main className="mx-auto grid max-w-5xl gap-12 px-5 py-12 md:grid-cols-2">
        <div>
          <Link to="/{-$lang}" params={langParams(lang)} hash="piezas" className="text-sm text-mute">
            {t.back}
          </Link>
          <p className="mt-6 text-xs tracking-widest text-mute">{text.kicker}</p>
          <h1 className="mt-3 font-serif text-5xl tracking-tight">{text.name}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">{text.body}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">{text.not}</p>
          <div className="mt-8 flex items-center gap-5">
            <p className="font-serif text-3xl tabular-nums">{formatMoney(priceOf(piece.id, country), country, lang)}</p>
            <button type="button" onClick={() => add(piece.id)} className="min-h-11 bg-olive px-5 text-sm text-paper">
              {t.add}
            </button>
          </div>
          <LookSwitch />
        </div>
        {photo ? (
          <img src={photo} alt={text.name} className="w-full" />
        ) : (
          <HouseBook copy={t} house={sample} look={look} />
        )}
      </main>
    </Frame>
  );
}
