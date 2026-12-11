import type { Dict } from "@/lib/i18n";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectGrid } from "./ProjectGrid";

export function Projects({ t }: { t: Pick<Dict, "work" | "projects"> }) {
  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-32">
      <SectionHeader id="proyectos-title" index="01" eyebrow={t.work.eyebrow} heading={t.work.heading} sub={t.work.sub} />
      <ProjectGrid t={t.work} texts={t.projects} />
    </section>
  );
}
