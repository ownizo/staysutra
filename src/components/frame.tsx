import { Link, useParams } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Wordmark } from "@/components/wordmark";
import { copy, type Lang } from "@/lib/copy";
import { isCountry, isLang, langLabel, langs, localizedPath, markets } from "@/lib/markets";
import { cartCount, useShop } from "@/lib/store";

export function useLang(): Lang {
  const params = useParams({ strict: false });
  const value = "lang" in params ? params.lang : undefined;
  const raw = typeof value === "string" ? value : undefined;
  return isLang(raw) ? raw : "es";
}

export function langParams(lang: Lang) {
  return { lang: lang === "es" ? undefined : lang };
}

export function useReadyShop() {
  const shop = useShop();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void useShop.persist.rehydrate();
    setReady(true);
  }, []);
  return { ...shop, ready };
}

function remember(name: string, value: string) {
  document.cookie = `staysutra_${name}=${value};path=/;max-age=31536000;SameSite=Lax`;
}

function remembered(name: string) {
  const match = document.cookie.match(new RegExp(`(?:^|; )staysutra_${name}=([^;]+)`));
  return match?.[1];
}

export function Frame({ children }: { children: ReactNode }) {
  const lang = useLang();
  const setLang = useShop((s) => s.setLang);
  const { setCountry, lines, ready } = useReadyShop();
  const t = copy[lang];
  const count = ready ? cartCount(lines) : 0;

  useEffect(() => {
    document.documentElement.lang = lang;
    setLang(lang);
    const countryCookie = remembered("country");
    if (isCountry(countryCookie)) setCountry(countryCookie);
    if (remembered("lang")) return;
    if (lang !== "es") {
      remember("lang", lang);
      return;
    }
    void fetch("/api/geo")
      .then((response) => response.json())
      .then((data: { lang?: string; country?: string }) => {
        if (isCountry(data.country) && !countryCookie) {
          setCountry(data.country);
          remember("country", data.country);
        }
        if (isLang(data.lang) && data.lang !== "es") {
          remember("lang", data.lang);
          window.location.replace(localizedPath(data.lang, window.location.pathname) + window.location.search);
        }
      })
      .catch(() => undefined);
  }, [lang, setCountry, setLang]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <Link to="/{-$lang}" params={langParams(lang)} className="text-ink" aria-label={t.mark}>
            <Wordmark />
          </Link>
          <nav className="flex items-center gap-5 text-sm">
            <LangSwitch lang={lang} />
            <Link to="/{-$lang}" params={langParams(lang)} hash="piezas" className="hidden text-ink sm:inline">
              {t.pieces}
            </Link>
            <Link to="/{-$lang}/cesta" params={langParams(lang)} className="min-h-11 inline-flex items-center gap-2 text-ink">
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
            <Link to="/{-$lang}/guias" params={langParams(lang)}>{t.guides}</Link>
            <Link to="/{-$lang}/privacidad" params={langParams(lang)}>{t.privacy}</Link>
            <Link to="/{-$lang}/condiciones" params={langParams(lang)}>{t.terms}</Link>
          </nav>
          <p className="font-serif text-ink">staysutra</p>
        </div>
      </footer>
    </div>
  );
}

function LangSwitch({ lang }: { lang: Lang }) {
  return (
    <label className="min-h-11 inline-flex items-center">
      <span className="sr-only">{langLabel[lang]}</span>
      <select
        value={lang}
        onChange={(event) => {
          const next = event.target.value;
          if (!isLang(next)) return;
          remember("lang", next);
          window.location.assign(localizedPath(next, window.location.pathname) + window.location.search + window.location.hash);
        }}
        className="min-h-11 bg-paper text-sm text-ink"
      >
        {langs.map((item) => (
          <option key={item} value={item}>
            {langLabel[item]}
          </option>
        ))}
      </select>
    </label>
  );
}

export function CountrySelect({ lang }: { lang: Lang }) {
  const country = useShop((s) => s.country);
  const setCountry = useShop((s) => s.setCountry);
  return (
    <label className="grid gap-2 text-sm">
      <span className="text-mute">{copy[lang].country}</span>
      <select
        value={country}
        onChange={(event) => {
          const next = event.target.value;
          if (!isCountry(next)) return;
          setCountry(next);
          remember("country", next);
        }}
        className="min-h-11 border border-line bg-paper px-3 text-ink"
      >
        {markets.map((market) => (
          <option key={market.country} value={market.country}>
            {market.name[lang]}
          </option>
        ))}
      </select>
    </label>
  );
}