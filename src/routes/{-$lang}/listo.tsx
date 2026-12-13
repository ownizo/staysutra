import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { HouseBook } from "@/components/book";
import { Frame, langParams, useLang, useReadyShop } from "@/components/frame";
import { copy } from "@/lib/copy";
import { confirmCheckout } from "@/lib/order";
import { needsAddress, useShop } from "@/lib/store";

export const Route = createFileRoute("/{-$lang}/listo")({
  validateSearch: (search: Record<string, unknown>) => ({
    session_id: typeof search.session_id === "string" ? search.session_id : "",
  }),
  component: Done,
});

function Done() {
  const { session_id } = Route.useSearch();
  const lang = useLang();
  const { order, ready } = useReadyShop();
  const place = useShop((s) => s.place);
  const t = copy[lang];
  const [copied, setCopied] = useState<string | null>(null);
  const [pending, setPending] = useState(Boolean(session_id));
  const [payError, setPayError] = useState("");
  const started = useRef(false);

  useEffect(() => {
    if (!session_id || started.current) return;
    started.current = true;
    void confirmCheckout({ data: { sessionId: session_id } }).then((result) => {
      if ("error" in result) setPayError(result.error);
      else place(result.order);
      setPending(false);
    });
  }, [session_id, place]);

  async function copyText(title: string, body: string) {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(title);
    } catch {
      setCopied(null);
    }
  }

  if (!ready || pending) {
    return (
      <Frame>
        <main className="mx-auto max-w-3xl px-5 py-12">
          <p className="text-sm text-mute">{pending ? t.payWait : ""}</p>
        </main>
      </Frame>
    );
  }

  if (!order) {
    return (
      <Frame>
        <main className="mx-auto max-w-xl px-5 py-12">
          <h1 className="font-serif text-4xl">{payError || t.empty}</h1>
          <Link to="/{-$lang}" params={langParams(lang)} className="mt-8 inline-flex min-h-11 items-center underline">
            {t.browse}
          </Link>
        </main>
      </Frame>
    );
  }

  const house = {
    house: order.house,
    city: order.city,
    wifi: order.wifi,
    password: order.password,
  };
  const ship = needsAddress(order.items);

  return (
    <Frame>
      <main className="mx-auto max-w-3xl px-5 py-12">
        <p className="text-xs tracking-widest text-mute">
          {t.doneKicker} {order.id}
        </p>
        <h1 className="mt-3 font-serif text-5xl tracking-tight">{t.doneTitle}</h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-mute">{t.doneLead}</p>
        {ship && order.address ? (
          <p className="mt-4 text-sm">
            {t.packNote} {order.address}, {order.postcode} {order.city}.
          </p>
        ) : null}
        {order.gelatoId ? (
          <p className="mt-3 text-sm">
            {t.gelatoOk}: {order.gelatoId}
          </p>
        ) : order.gelatoNote ? (
          <p className="mt-3 text-sm">
            {t.gelatoBad}. {order.gelatoNote}
          </p>
        ) : null}
        <p className="mt-3 text-sm text-mute">{order.mailNote ? `${t.mailBad}. ${order.mailNote}` : t.mailOk}</p>

        <h2 className="mt-12 font-serif text-2xl">{t.book}</h2>
        <div className="mt-4">
          <HouseBook copy={t} house={house} look={order.look} />
        </div>

        <h2 className="mt-12 font-serif text-2xl">{t.messages}</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {t.messageSet.map((message) => {
            const body = message.body(order.house, order.wifi, order.password);
            return (
              <li key={message.title} className="py-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs tracking-widest text-mute">{message.title}</p>
                  <button
                    type="button"
                    onClick={() => void copyText(message.title, body)}
                    className="min-h-11 text-sm text-ink"
                  >
                    {copied === message.title ? t.copied : t.copy}
                  </button>
                </div>
                <p className="mt-3 text-sm leading-relaxed">{body}</p>
              </li>
            );
          })}
        </ul>

        <Link to="/{-$lang}" params={langParams(lang)} className="mt-10 inline-flex min-h-11 items-center text-sm underline">
          {t.another}
        </Link>
      </main>
    </Frame>
  );
}
