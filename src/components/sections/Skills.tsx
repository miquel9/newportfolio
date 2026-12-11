"use client";

import type { Dict } from "@/lib/i18n";
import { useUI } from "@/components/providers/UIProvider";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Skills({ t, titles }: { t: Dict["skills"]; titles: Record<string, string> }) {
  const { openProject } = useUI();
  return (
    <section id="lo-que-hago" aria-labelledby="lo-que-hago-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-28">
      <SectionHeader id="lo-que-hago-title" heading={t.heading} />
      <dl className="divide-y divide-line border-y border-line">
        {t.items.map((item) => (
          <div key={item.title} className="grid gap-3 py-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10">
            <dt className="text-2xl font-semibold tracking-tight">{item.title}</dt>
            <dd>
              <p className="max-w-[60ch] text-pretty text-lg leading-relaxed text-fg-2">{item.text}</p>
              <p className="mt-3 text-sm text-fg-3">
                {t.used}{" "}
                {item.projects.map((id, i) => (
                  <span key={id}>
                    {i > 0 ? ", " : null}
                    <button
                      type="button"
                      onClick={() => openProject(id)}
                      aria-haspopup="dialog"
                      className="text-fg-2 underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg hover:decoration-fg-3"
                    >
                      {titles[id]}
                    </button>
                  </span>
                ))}
              </p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
