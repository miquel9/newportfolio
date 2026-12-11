import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { Backdrop } from "@/components/background/Backdrop";
import { InlineScript, themeScript } from "@/components/providers/InlineScript";
import { UIProvider } from "@/components/providers/UIProvider";
import { site } from "@/content/site";
import { defaultLang, getDict, hasLang, homeHref, htmlLang, langs, ogLocale, type Lang } from "@/lib/i18n";
import "../globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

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
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05070b" },
    { media: "(prefers-color-scheme: light)", color: "#f2f4f8" },
  ],
  colorScheme: "dark light",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = resolveLang((await params).lang);
  return (
    <html lang={htmlLang[lang]} data-theme="dark" className={`${geist.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-lg bg-accent px-4 py-2 font-medium text-accent-ink transition-transform focus:translate-y-0"
        >
          {getDict(lang).skip}
        </a>
        <Backdrop />
        <UIProvider>{children}</UIProvider>
      </body>
    </html>
  );
}
