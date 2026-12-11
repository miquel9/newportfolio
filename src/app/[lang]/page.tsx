import { notFound } from "next/navigation";
import { CommandPalette } from "@/components/command/CommandPalette";
import { Hero } from "@/components/hero/Hero";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { Projects } from "@/components/projects/Projects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Skills } from "@/components/sections/Skills";
import { projectIds, site } from "@/content/site";
import { getDict, hasLang } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();
  const t = getDict(lang);
  const titles = Object.fromEntries(projectIds.map((id) => [id, t.projects[id].title]));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    url: site.url,
    email: `mailto:${site.email}`,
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
        <Hero t={t} lang={lang} />
        <Projects t={t} />
        <Skills t={t.skills} titles={titles} />
        <About t={t.about} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
      <CommandPalette lang={lang} t={t.cmd} nav={t.nav} titles={titles} />
    </>
  );
}
