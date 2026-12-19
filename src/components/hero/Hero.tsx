import { htmlLang, type Dict, type Lang } from "@/lib/i18n";
import { HeroHeadline } from "./HeroHeadline";
import { ParticleName, type MorphItem } from "./ParticleName";

export function Hero({ t, lang }: { t: Pick<Dict, "hero" | "morph" | "projects">; lang: Lang }) {
  const h = t.hero;
  const p = t.projects;
  // Running, F1Gest y Presupuestos comparten forma: los tres son aplicaciones a medida
  const softwareKind = new Intl.ListFormat(htmlLang[lang], { type: "conjunction" }).format(
    [p.running.title, p.f1gest.title, p.presupuestos.title],
  );
  const items: MorphItem[] = [
    { shape: "name", title: "Miquel Navarrete", kind: t.morph.student, target: "#sobre-mi" },
    { shape: "kinema", title: p.kinema.title, kind: p.kinema.kind, target: "kinema" },
    { shape: "medidor", title: p.medidor.title, kind: p.medidor.kind, target: "medidor" },
    { shape: "arcade", title: p.arcade.title, kind: p.arcade.kind, target: "arcade" },
    { shape: "software", title: t.morph.software, kind: softwareKind, target: "#proyectos" },
    { shape: "noticias", title: p.noticias.title, kind: p.noticias.kind, target: "noticias" },
  ];

  return (
    <section id="inicio" className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-5 pb-16 pt-28 sm:pt-32 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-12">
      <div>
        <p className="mb-6 text-fg-2">{h.intro}</p>
        <HeroHeadline lines={h.lines} />
        <p className="mt-8 max-w-[52ch] text-pretty text-lg leading-relaxed text-fg-2">{h.sub}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#contacto"
            className="inline-flex h-11 items-center rounded-lg bg-accent px-5 font-medium text-accent-ink transition-colors hover:bg-accent-strong"
          >
            {h.primary}
          </a>
          <a
            href="#proyectos"
            className="inline-flex h-11 items-center rounded-lg border border-line-strong px-5 font-medium text-fg transition-colors hover:border-fg-3"
          >
            {h.secondary}
          </a>
        </div>
      </div>
      <ParticleName items={items} label={t.morph.label} />
    </section>
  );
}
