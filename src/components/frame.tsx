import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Wordmark } from "@/components/wordmark";
import { copy, type Lang } from "@/lib/copy";
import { cartCount, useShop } from "@/lib/store";

export function useReadyShop() {
  const shop = useShop();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void useShop.persist.rehydrate();
    setReady(true);
  }, []);
  return { ...shop, ready };
}

export function Frame({ children }: { children: ReactNode }) {
  const { lang, setLang, lines, ready } = useReadyShop();
  const t = copy[lang];
  const count = ready ? cartCount(lines) : 0;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <Link to="/" className="text-ink" aria-label={t.mark}>
            <Wordmark />
          </Link>
          <nav className="flex items-center gap-5 text-sm">
            <LangSwitch lang={lang} setLang={setLang} />
            <Link to="/" hash="piezas" className="hidden text-ink sm:inline">
              {t.pieces}
            </Link>
            <Link to="/cesta" className="min-h-11 inline-flex items-center gap-2 text-ink">
              {t.cart}
              <span className="tabular-nums text-mute">{count}</span>
            </Link>
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-sm text-mute sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-sm leading-relaxed">{t.footer}</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-2">
            <Link to="/guias">{lang === "es" ? "Guías" : "Guides"}</Link>
            <Link to="/privacidad">{lang === "es" ? "Privacidad" : "Privacy"}</Link>
            <Link to="/condiciones">{lang === "es" ? "Condiciones" : "Terms"}</Link>
          </nav>
          <p className="font-serif text-ink">staysutra</p>
        </div>
      </footer>
    </div>
  );
}

function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <button
        type="button"
        onClick={() => setLang("es")}
        className={`min-h-11 px-1 ${lang === "es" ? "text-ink" : "text-mute"}`}
        aria-pressed={lang === "es"}
      >
        ES
      </button>
      <span className="text-stone" aria-hidden>
        /
      </span>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`min-h-11 px-1 ${lang === "en" ? "text-ink" : "text-mute"}`}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}
