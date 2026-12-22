"use client";

import type { Dict } from "@/lib/i18n";
import { useUI } from "@/components/providers/UIProvider";

export function Skills({ t, titles }: { t: Dict["skills"]; titles: Record<string, string> }) {
  const { openProject } = useUI();
  return (
    <section id="lo-que-hago" aria-labelledby="lo-que-hago-title" className="border-y border-line bg-bg-2">
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-10 px-5 py-20 md:py-28 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)]">
        <h2 id="lo-que-hago-title" className="text-[clamp(2.25rem,4.6vw,3.25rem)] leading-[1.1] lg:sticky lg:top-28 lg:self-start">
          {t.heading}
        </h2>
        <div className="space-y-14">
          {t.items.map((item) => (
            <div key={item.title}>
              <h3 className="text-[clamp(1.75rem,3vw,2.25rem)] leading-tight">{item.title}</h3>
              <p className="mt-3 max-w-[58ch] text-pretty text-lg leading-relaxed text-fg-2">{item.text}</p>
              <p className="mt-2 text-fg-3">
                {t.used}{" "}
                {item.projects.map((id, i) => (
                  <span key={id}>
                    {i > 0 ? ", " : null}
                    <button
                      type="button"
                      onClick={() => openProject(id)}
                      aria-haspopup="dialog"
                      className="py-2 text-fg underline decoration-fg-3 underline-offset-4 transition-colors hover:decoration-accent"
                    >
                      {titles[id]}
                    </button>
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
