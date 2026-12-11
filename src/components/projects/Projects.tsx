import type { Dict } from "@/lib/i18n";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectGrid } from "./ProjectGrid";

export function Projects({ t }: { t: Pick<Dict, "work" | "projects"> }) {
  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-28">
      <SectionHeader id="proyectos-title" heading={t.work.heading} />
      <ProjectGrid t={t.work} texts={t.projects} />
    </section>
  );
}
