import { createFileRoute, Link } from "@tanstack/react-router";
import { CountrySelect, Frame, langParams, useLang, useReadyShop } from "@/components/frame";
import { pieceById } from "@/lib/catalog";
import { copy } from "@/lib/copy";
import { formatMoney, priceOf, shippingNote } from "@/lib/markets";
import { cartTotal } from "@/lib/store";

export const Route = createFileRoute("/{-$lang}/cesta")({ component: Basket });

function Basket() {
  const lang = useLang();
  const { lines, ready, setQty, remove, country } = useReadyShop();
  const t = copy[lang];
  const total = cartTotal(lines, country);

  return (
    <Frame>
      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="font-serif text-5xl tracking-tight">{t.cart}</h1>
        {!ready || lines.length === 0 ? (
          <div className="mt-10 border-t border-line pt-8">
            <p className="font-serif text-2xl">{t.empty}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-mute">{t.emptyLead}</p>
            <Link
              to="/{-$lang}"
              params={langParams(lang)}
              hash="piezas"
              className="mt-8 inline-flex min-h-11 items-center bg-olive px-5 text-sm text-paper"
            >
              {t.browse}
            </Link>
          </div>
        ) : (
          <>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {lines.map((line) => {
                const piece = pieceById(line.id);
                if (!piece) return null;
                const text = t.piece[line.id];
                return (
                  <li key={line.id} className="grid gap-4 py-6 sm:grid-cols-[1fr_auto] sm:items-center">
                    <div>
                      <Link to="/{-$lang}/pieza/$id" params={{ ...langParams(lang), id: line.id }} className="font-serif text-2xl">
                        {text.name}
                      </Link>
                      <p className="mt-1 text-sm text-mute">{text.kicker}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <label className="flex items-center gap-2 text-sm text-mute">
                        {t.qty}
                        <input
                          type="number"
                          min={1}
                          max={9}
                          value={line.qty}
                          onChange={(event) => setQty(line.id, Number(event.target.value))}
                          className="w-16 border border-line bg-paper px-2 py-2 text-ink tabular-nums"
                        />
                      </label>
                      <p className="min-w-20 font-serif text-xl tabular-nums">
                        {formatMoney(priceOf(piece.id, country) * line.qty, country, lang)}
                      </p>
                      <button type="button" onClick={() => remove(line.id)} className="min-h-11 text-sm text-mute">
                        {t.remove}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 grid gap-6">
              <CountrySelect lang={lang} />
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs tracking-widest text-mute">{t.subtotal}</p>
                  <p className="mt-2 font-serif text-4xl tabular-nums">{formatMoney(total, country, lang)}</p>
                  <p className="mt-2 max-w-xs text-sm text-mute">{shippingNote(country, lang)}</p>
                </div>
                <Link
                  to="/{-$lang}/pedido"
                  params={langParams(lang)}
                  className="inline-flex min-h-11 items-center justify-center bg-olive px-5 text-sm text-paper"
                >
                  {t.checkout}
                </Link>
              </div>
            </div>
          </>
        )}
      </main>
    </Frame>
  );
}
