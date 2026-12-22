import { stack, stackGroupIds } from "@/content/site";
import type { Dict } from "@/lib/i18n";

export function About({ t }: { t: Dict["about"] }) {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20 md:py-28">
      <h2 id="sobre-mi-title" className="text-2xl text-fg-2">{t.heading}</h2>
      <p className="mt-5 max-w-[26ch] text-pretty font-display text-[clamp(2rem,4.8vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.015em] sm:max-w-[30ch]">
        {t.statement}
      </p>

      <div className="mt-16 grid gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20">
        <ol className="space-y-8">
          {t.timeline.map((entry) => (
            <li key={entry.title} className="grid gap-x-6 sm:grid-cols-[6rem_minmax(0,1fr)]">
              <p className="text-fg-3">{entry.when}</p>
              <div>
                <p className="font-display text-xl font-semibold leading-snug text-fg">{entry.title}</p>
                <p className="mt-1 text-fg-2">{entry.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div>
          <h3 className="text-xl leading-snug">{t.stackHeading}</h3>
          <dl className="mt-4 space-y-4">
            {stackGroupIds.map((g) => (
              <div key={g}>
                <dt className="text-sm text-fg-3">{t.stackGroups[g]}</dt>
                <dd className="text-fg-2">{stack[g].join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
