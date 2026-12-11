import es, { type Dict } from "@/content/dictionaries/es";
import en from "@/content/dictionaries/en";
import va from "@/content/dictionaries/va";

export const langs = ["es", "en", "va"] as const;
export type Lang = (typeof langs)[number];
export type { Dict };

export const defaultLang: Lang = "es";

export const htmlLang: Record<Lang, string> = { es: "es", en: "en", va: "ca-ES-valencia" };
export const ogLocale: Record<Lang, string> = { es: "es_ES", en: "en_US", va: "ca_ES" };
export const langLabel: Record<Lang, { code: string; name: string }> = {
  es: { code: "ES", name: "Español" },
  en: { code: "EN", name: "English" },
  va: { code: "VA", name: "Valencià" },
};

const dictionaries: Record<Lang, Dict> = { es, en, va };

export const hasLang = (value: string): value is Lang => (langs as readonly string[]).includes(value);

export const getDict = (lang: Lang): Dict => dictionaries[lang];

/** El español se sirve en la raíz; el resto con prefijo. */
export const homeHref = (lang: Lang) => (lang === defaultLang ? "/" : `/${lang}`);
