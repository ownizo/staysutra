import type { CSSProperties } from "react";
import type { Copy } from "@/lib/copy";
import { lookById, type LookId } from "@/lib/looks";

export type HouseCard = {
  house: string;
  city: string;
  wifi: string;
  password: string;
};

export function HouseBook({ copy, house, look = "papel" }: { copy: Copy; house: HouseCard; look?: LookId }) {
  const tone = lookById(look);
  return (
    <article className="border" style={{ background: tone.paper, color: tone.ink, borderColor: tone.line }}>
      <header
        className="flex items-start justify-between gap-4 border-b px-5 py-4"
        style={{ borderColor: tone.line }}
      >
        <p className="font-serif text-sm">{copy.mark}</p>
        <p className="text-right text-sm" style={{ color: tone.mute }}>
          {house.city}
        </p>
      </header>
      <div className="px-5 py-6">
        <div className="h-px w-8" style={{ background: tone.rule }} />
        <h3 className="mt-4 font-serif text-4xl leading-none tracking-tight">{house.house}</h3>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-widest" style={{ color: tone.mute }}>
              {copy.network}
            </dt>
            <dd className="mt-2 font-sans text-lg">{house.wifi}</dd>
            <dd className="mt-1 font-sans text-lg tabular-nums">{house.password}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest" style={{ color: tone.mute }}>
              {copy.departure}
            </dt>
            <dd className="mt-2 text-sm leading-relaxed">{copy.departureBody}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs uppercase tracking-widest" style={{ color: tone.mute }}>
              {copy.waste}
            </dt>
            <dd className="mt-2 max-w-prose text-sm leading-relaxed">{copy.wasteBody}</dd>
          </div>
        </dl>
      </div>
      <footer className="border-t px-5 py-3" style={{ borderColor: tone.line }}>
        <p className="text-xs tracking-widest" style={{ color: tone.mute }}>
          staysutra
        </p>
      </footer>
    </article>
  );
}

const birch = "linear-gradient(100deg, #f4e7d2 0%, #e7d3b4 40%, #d7be96 70%, #f7efe2 100%)";

export function PlaqueFace({
  material,
  look = "papel",
  house,
  city,
  wifi,
  password,
}: {
  material: "acrilico" | "madera";
  look?: LookId;
  house: HouseCard;
  city?: string;
  wifi: string;
  password: string;
}) {
  const tone = lookById(look);
  const wood = material === "madera";
  const darkWood = wood && look === "noche";
  const letter: CSSProperties = darkWood
    ? { backgroundImage: birch, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }
    : { color: wood ? "#1a1814" : tone.ink };
  return (
    <article
      className="flex aspect-[2/3] flex-col border p-8"
      style={{
        background: wood && look !== "noche" ? birch : tone.paper,
        color: wood && !darkWood ? "#1a1814" : tone.ink,
        borderColor: tone.line,
      }}
    >
      <p className="font-serif text-sm" style={letter}>
        staysutra
      </p>
      <p className="mt-2 text-right text-sm" style={letter}>
        {house.city || city}
      </p>
      <h3 className="mt-10 font-serif text-5xl leading-none tracking-tight" style={letter}>
        {house.house}
      </h3>
      <p className="mt-10 text-xs tracking-widest" style={letter}>
        LA RED
      </p>
      <p className="mt-2 text-lg" style={letter}>
        {wifi}
      </p>
      <p className="text-lg tabular-nums" style={letter}>
        {password}
      </p>
      <p className="mt-8 text-xs tracking-widest" style={letter}>
        LA SALIDA
      </p>
      <p className="mt-2 text-sm" style={letter}>
        Antes de las 11. Luces apagadas. Llaves sobre la mesa.
      </p>
    </article>
  );
}

export function VisitCover({ look = "papel", house, city }: { look?: LookId; house: string; city: string }) {
  const tone = lookById(look);
  return (
    <article
      className="flex aspect-[148/210] flex-col border p-8"
      style={{ background: tone.paper, color: tone.ink, borderColor: tone.line }}
    >
      <p className="font-serif text-sm">staysutra</p>
      <p className="mt-16 text-xs tracking-widest" style={{ color: tone.mute }}>
        Libro de visitas
      </p>
      <h3 className="mt-4 font-serif text-5xl leading-none tracking-tight">{house}</h3>
      <p className="mt-6 text-sm" style={{ color: tone.mute }}>
        {city}
      </p>
    </article>
  );
}
