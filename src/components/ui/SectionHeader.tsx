import { Reveal } from "./Reveal";

type Props = { index: string; eyebrow: string; heading: string; sub?: string; id?: string };

/** Cabecera de sección: índice mono tipo ruta + titular grande. */
export function SectionHeader({ index, eyebrow, heading, sub, id }: Props) {
  return (
    <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-end">
      <div>
        <p className="mb-4 flex items-center gap-3 font-mono text-xs text-fg-3">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-line-strong" />
          <span className="uppercase tracking-[0.18em]">{eyebrow}</span>
        </p>
        <h2 id={id} className="text-balance text-[clamp(2.1rem,5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          {heading}
        </h2>
      </div>
      {sub ? <p className="text-pretty text-lg leading-relaxed text-fg-2 md:pb-2">{sub}</p> : null}
    </Reveal>
  );
}
