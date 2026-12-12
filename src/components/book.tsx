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
