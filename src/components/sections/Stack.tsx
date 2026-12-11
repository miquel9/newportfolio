import { logos } from "@/content/site";
import type { Dict } from "@/lib/i18n";
import { SectionHeader } from "@/components/ui/SectionHeader";

function Row({ items, reverse }: { items: readonly (typeof logos)[number][]; reverse?: boolean }) {
  // Se duplica la lista para que el bucle sea continuo
  const doubled = [...items, ...items];
  return (
    <div className="group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <ul
        className="flex w-max shrink-0 animate-marquee gap-3 pr-3 group-hover:[animation-play-state:paused]"
        style={reverse ? { animationDirection: "reverse", animationDuration: "48s" } : undefined}
      >
        {doubled.map((l, i) => (
          <li
            key={`${l.file}-${i}`}
            aria-hidden={i >= items.length ? "true" : undefined}
            className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
          >
            <span className="logo-mask size-5" style={{ ["--logo" as string]: `url(/logos/${l.file}.svg)` }} />
            <span className="whitespace-nowrap font-mono text-sm">{l.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Stack({ t }: { t: Dict["stack"] }) {
  const half = Math.ceil(logos.length / 2);
  return (
    <section id="stack" aria-labelledby="stack-title" className="relative scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader id="stack-title" index="03" eyebrow={t.eyebrow} heading={t.heading} />
      </div>
      <div className="space-y-3">
        <Row items={logos.slice(0, half)} />
        <Row items={logos.slice(half)} reverse />
      </div>
    </section>
  );
}
