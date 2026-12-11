import { notFound } from "next/navigation";
import { CommandPalette } from "@/components/command/CommandPalette";
import { Hero } from "@/components/hero/Hero";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { Telemetry } from "@/components/layout/Telemetry";
import { Projects } from "@/components/projects/Projects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Pipeline } from "@/components/sections/Pipeline";
import { Stack } from "@/components/sections/Stack";
import { projectIds, site } from "@/content/site";
import { getDict, hasLang } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();
  const t = getDict(lang);
  const titles = Object.fromEntries(projectIds.map((id) => [id, t.projects[id].title]));

  // Datos estructurados para buscadores
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle: t.hero.role,
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universitat Politècnica de València" },
    address: { "@type": "PostalAddress", addressLocality: "València", addressCountry: "ES" },
    sameAs: [site.github, site.linkedin],
    knowsAbout: ["Computer vision", "Artificial intelligence", "Robotics", "Software engineering"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Nav lang={lang} t={t.nav} />
      <main id="main">
        <Hero t={t} />
        <Projects t={t} />
        <Pipeline t={t.pipeline} />
        <Stack t={t.stack} />
        <About t={t.about} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
      <CommandPalette lang={lang} t={t.cmd} nav={t.nav} stack={t.stack.eyebrow} titles={titles} />
      <Telemetry t={t.telemetry} />
    </>
  );
}
