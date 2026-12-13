import { looks, type LookId } from "@/lib/looks";
import { useLang, useReadyShop } from "@/components/frame";

export function LookSwitch() {
  const lang = useLang();
  const { look, setLook } = useReadyShop();
  const label = lang === "es" ? "La versión" : lang === "de" ? "Die Fassung" : lang === "it" ? "La versione" : lang === "nl" ? "De versie" : lang === "pl" ? "Wersja" : lang === "fr" ? "La version" : "The version";
  return (
    <div className="mt-8">
      <p className="text-xs tracking-widest text-mute">{label}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {looks.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLook(item.id)}
            aria-pressed={look === item.id}
            className="min-h-11 border px-3 text-sm"
            style={{
              background: item.paper,
              color: item.ink,
              borderColor: look === item.id ? item.rule : item.line,
            }}
          >
            {item[lang]}
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm text-mute">{looks.find((item) => item.id === look)?.note[lang]}</p>
    </div>
  );
}

export function useLookId(): LookId {
  return useReadyShop().look;
}
