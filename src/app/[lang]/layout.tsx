import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import { defaultLang, getDict, hasLang, homeHref, htmlLang, langs, ogLocale, type Lang } from "@/lib/i18n";
import { fontVariables } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

const resolveLang = (value: string): Lang => (hasLang(value) ? value : defaultLang);

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const lang = resolveLang((await params).lang);
  const t = getDict(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s · ${site.name}` },
    description: t.meta.description,
    authors: [{ name: site.fullName, url: site.url }],
    creator: site.fullName,
    keywords: ["Miquel Navarrete", "portfolio", "Ingeniería Informática", "UPV", "visión por computador", "computer vision", "IA", "Next.js"],
    alternates: {
      canonical: homeHref(lang),
      languages: { es: "/", en: "/en", "ca-ES-valencia": "/va", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      url: homeHref(lang),
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: ogLocale[lang],
      images: [{ url: `/img/og/${lang}.jpg`, width: 1200, height: 630, alt: t.meta.title }],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: [`/img/og/${lang}.jpg`] },
  };
}

export const viewport: Viewport = {
  themeColor: "#0c0c0d",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = resolveLang((await params).lang);
  return (
    <html lang={htmlLang[lang]} className={fontVariables}>
      <body>
        <a href="#main" className="skip">{getDict(lang).skip}</a>
        {children}
      </body>
    </html>
  );
}
