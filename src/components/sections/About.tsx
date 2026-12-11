import type { Dict } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";

// Hashes decorativos para el "git log" (estables entre renders)
const hashes = ["a1f3c9e", "7be21d0", "3c90f4a"];

export function About({ t }: { t: Dict["about"] }) {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-32">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 font-mono text-xs text-fg-3">
            <span className="text-accent">04</span>
            <span className="h-px w-8 bg-line-strong" />
            <span className="uppercase tracking-[0.18em]">{t.eyebrow}</span>
          </p>
          <h2 id="sobre-mi-title" className="sr-only">
            {t.eyebrow}
          </h2>
          <p className="text-pretty text-[clamp(1.6rem,3.2vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.02em] text-fg">
            {t.statement.split(": ").map((part, i, arr) =>
              i === 0 && arr.length > 1 ? (
                <span key={i} className="text-fg-3">
                  {part}:{" "}
                </span>
              ) : (
                <span key={i}>{part}</span>
              ),
            )}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="panel overflow-hidden rounded-2xl">
            <div className="flex items-center gap-2 border-b border-line px-4 py-2.5 font-mono text-[11px] text-fg-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-line-strong" />
                <span className="size-2.5 rounded-full bg-line-strong" />
                <span className="size-2.5 rounded-full bg-line-strong" />
              </span>
              <span className="ml-2">
                <span className="text-ok">miquel@upv</span>:<span className="text-accent">~</span>$ git log --graph
              </span>
            </div>
            <ol className="relative px-5 py-6 font-mono text-sm">
              <span aria-hidden className="absolute bottom-8 left-[27px] top-8 w-px bg-line-strong" />
              {t.log.map((entry, i) => (
                <li key={entry.title} className="relative grid grid-cols-[16px_minmax(0,1fr)] gap-4 pb-7 last:pb-0">
                  <span
                    aria-hidden
                    className={`relative z-10 mt-1 size-[15px] rounded-full border-2 ${i === 0 ? "border-signal bg-[color-mix(in_oklab,var(--signal)_25%,transparent)]" : "border-accent bg-bg"}`}
                  />
                  <div>
                    <p className="flex flex-wrap items-baseline gap-x-2 text-xs">
                      <span className="text-signal">{hashes[i]}</span>
                      <span className="text-fg-3">
                        (<span className={i === 0 ? "text-cyan" : "text-fg-2"}>{entry.ref}</span>)
                      </span>
                    </p>
                    <p className="mt-1 font-sans text-base font-medium text-fg">{entry.title}</p>
                    <p className="mt-1 font-sans text-[15px] leading-relaxed text-fg-2">{entry.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
