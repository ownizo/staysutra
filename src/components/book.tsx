import type { Copy } from "@/lib/copy";

export type HouseCard = {
  house: string;
  city: string;
  wifi: string;
  password: string;
};

export function HouseBook({ copy, house }: { copy: Copy; house: HouseCard }) {
  return (
    <article className="border border-line bg-paper text-ink">
      <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
        <p className="font-serif text-sm tracking-wide">{copy.mark}</p>
        <p className="text-right text-sm text-mute">{house.city}</p>
      </header>
      <div className="px-5 py-6">
        <h3 className="font-serif text-4xl leading-none tracking-tight">{house.house}</h3>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-widest text-mute">{copy.network}</dt>
            <dd className="mt-2 font-sans text-lg">{house.wifi}</dd>
            <dd className="mt-1 font-sans text-lg tabular-nums text-ink">{house.password}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-mute">{copy.departure}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-ink">{copy.departureBody}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs uppercase tracking-widest text-mute">{copy.waste}</dt>
            <dd className="mt-2 max-w-prose text-sm leading-relaxed">{copy.wasteBody}</dd>
          </div>
        </dl>
      </div>
      <footer className="border-t border-line px-5 py-3">
        <p className="text-xs tracking-widest text-mute">Stay Sutra</p>
      </footer>
    </article>
  );
}
