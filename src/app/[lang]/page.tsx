import { notFound } from "next/navigation";
import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/layout/Nav";
import { getDict, hasLang } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();
  const t = getDict(lang);

  return (
    <>
      <Nav lang={lang} t={t.nav} />
      <main id="main">
        <Hero t={t} />
      </main>
    </>
  );
}
