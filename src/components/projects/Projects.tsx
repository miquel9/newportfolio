import type { Dict } from "@/lib/i18n";
import { ProjectGrid } from "./ProjectGrid";

export function Projects({ t }: { t: Pick<Dict, "work" | "projects"> }) {
  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20 md:py-28">
      <h2 id="proyectos-title" className="mb-10 text-[clamp(2.75rem,7vw,5rem)] leading-none md:mb-14">
        {t.work.heading}
      </h2>
      <ProjectGrid t={t.work} texts={t.projects} />
    </section>
  );
}
