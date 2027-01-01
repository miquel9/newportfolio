import { notFound } from "next/navigation";
import { Portfolio } from "@/components/Portfolio";
import { site } from "@/content/site";
import { getDict, hasLang } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();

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
      <Portfolio lang={lang} t={getDict(lang)} />
    </>
  );
}
