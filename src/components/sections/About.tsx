import { stack, stackGroupIds } from "@/content/site";
import type { Dict } from "@/lib/i18n";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function About({ t }: { t: Dict["about"] }) {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-28">
      <SectionHeader id="sobre-mi-title" heading={t.heading} />
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20">
        <div>
          <p className="max-w-[34ch] text-pretty text-[clamp(1.4rem,2.6vw,1.9rem)] font-medium leading-[1.3] tracking-[-0.015em]">{t.statement}</p>

          <ol className="mt-12 space-y-7 border-l border-line-strong pl-6">
            {t.timeline.map((entry) => (
              <li key={entry.title} className="relative">
                <span aria-hidden className="absolute -left-[29px] top-2 size-[9px] rounded-full border-2 border-accent bg-bg" />
                <p className="text-sm text-fg-3">{entry.when}</p>
                <p className="mt-0.5 font-medium text-fg">{entry.title}</p>
                <p className="mt-1 text-fg-2">{entry.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="text-lg font-semibold">{t.stackHeading}</h3>
          <dl className="mt-5 space-y-5">
            {stackGroupIds.map((g) => (
              <div key={g}>
                <dt className="text-sm text-fg-3">{t.stackGroups[g]}</dt>
                <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                  {stack[g].map((s) => (
                    <span key={s.name} className="inline-flex items-center gap-2 text-fg-2">
                      {s.logo ? <span aria-hidden className="logo-mask size-4" style={{ ["--logo" as string]: `url(/logos/${s.logo}.svg)` }} /> : null}
                      {s.name}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
