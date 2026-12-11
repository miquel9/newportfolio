import { AppWindow, ScanEye, Workflow } from "lucide-react";
import type { Dict } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const icons = [ScanEye, Workflow, AppWindow];
const calls = ["camera.stream()", "model.infer()", "app.deliver()"];

export function Pipeline({ t }: { t: Dict["pipeline"] }) {
  return (
    <section id="sistema" aria-labelledby="sistema-title" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-32">
      <SectionHeader id="sistema-title" index="02" eyebrow={t.eyebrow} heading={t.heading} sub={t.sub} />

      <ol className="relative grid gap-4 lg:grid-cols-3 lg:gap-0">
        {t.stages.map((s, i) => {
          const Icon = icons[i];
          return (
            <Reveal as="li" key={s.tag} delay={i * 0.12} className="relative flex">
              <article className="spotlight-static panel relative flex w-full flex-col rounded-2xl p-6 lg:mx-3">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="flex items-center gap-2 text-fg-3">
                    <span className="text-accent">0{i + 1}</span>
                    <span className="uppercase tracking-[0.18em]">{s.tag}</span>
                  </span>
                  <code className="rounded-md border border-line bg-bg-2 px-2 py-1 text-cyan">{calls[i]}</code>
                </div>

                <div className="mt-10 grid size-12 place-items-center rounded-xl border border-line-strong bg-bg-2 text-accent">
                  <Icon className="size-6" strokeWidth={1.6} aria-hidden />
                </div>

                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-pretty leading-relaxed text-fg-2">{s.text}</p>

                <p className="mt-auto pt-8 font-mono text-xs text-fg-3">
                  <span className="text-fg-3">{t.used} → </span>
                  <span className="text-fg-2">{s.proof}</span>
                </p>
              </article>

              {/* Conector con paquete de datos animado */}
              {i < t.stages.length - 1 ? (
                <>
                  <span aria-hidden className="absolute -right-3 top-1/2 z-10 hidden h-px w-6 bg-line-strong lg:block">
                    <span className="absolute -top-[3px] size-[7px] animate-packet rounded-full bg-cyan shadow-[0_0_10px_var(--cyan)]" style={{ animationDelay: `${i * 0.9}s` }} />
                  </span>
                  <span aria-hidden className="absolute -bottom-4 left-1/2 z-10 h-4 w-px bg-line-strong lg:hidden" />
                </>
              ) : null}
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
