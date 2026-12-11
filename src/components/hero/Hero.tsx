import { ArrowDownRight, ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import type { Dict } from "@/lib/i18n";
import { LocalTime } from "@/components/ui/LocalTime";
import { Reveal } from "@/components/ui/Reveal";
import { CommandHint } from "./CommandHint";
import { HeroHeadline } from "./HeroHeadline";
import { VisionFeed } from "./VisionFeed";

export function Hero({ t }: { t: Pick<Dict, "hero" | "feed"> }) {
  const h = t.hero;
  return (
    <section id="inicio" className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col px-5 pb-10 pt-28 sm:pt-32">
      <div className="grid flex-1 items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-10">
        <div>
          <Reveal y={10}>
            <p className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-fg-2">
              <span className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-ok opacity-60" />
                  <span className="relative size-2 rounded-full bg-ok" />
                </span>
                {h.status}
              </span>
              <span className="text-fg-3">
                <span className="text-accent">~/</span>
                {h.role}
              </span>
            </p>
          </Reveal>

          <HeroHeadline lines={h.lines} />

          <Reveal delay={0.45}>
            <p className="mt-7 max-w-[46ch] text-pretty text-lg leading-relaxed text-fg-2 sm:text-xl">{h.sub}</p>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#contacto"
                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-5 font-medium text-accent-ink shadow-[0_8px_30px_-8px_rgb(var(--glow)/0.7)] transition-[transform,background-color] hover:bg-accent-strong active:scale-[0.98]"
              >
                {h.primary}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
              <a
                href="#proyectos"
                className="group inline-flex h-12 items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 font-medium text-fg transition-colors hover:border-fg-3 active:scale-[0.98]"
              >
                {h.secondary}
                <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden />
              </a>
              <span className="ml-2">
                <CommandHint hint={h.hint} />
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3} y={24} className="mx-auto w-full max-w-[520px]">
          <VisionFeed t={t.feed} />
        </Reveal>
      </div>

      {/* Telemetría inferior */}
      <Reveal delay={0.8} y={0}>
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line font-mono text-[11px] sm:grid-cols-4">
          {[
            { k: "loc", v: site.location },
            { k: "coords", v: site.coords, wide: true },
            { k: "VLC", v: <LocalTime /> },
            { k: "uplink", v: "github.com/" + site.handle, wide: true },
          ].map((row) => (
            <div key={row.k} className={`${row.wide ? "hidden sm:flex" : "flex"} items-center justify-between gap-3 bg-surface-solid/70 px-4 py-3`}>
              <dt className="uppercase tracking-wider text-fg-3">{row.k}</dt>
              <dd className="truncate text-fg-2">{row.v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
