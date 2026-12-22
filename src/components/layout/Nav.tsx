"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useUI } from "@/components/providers/UIProvider";
import { homeHref, langLabel, langs, type Dict, type Lang } from "@/lib/i18n";
import { sectionIds, useActiveSection } from "@/lib/useActiveSection";
import { Tip } from "@/components/ui/Tip";

type Props = { lang: Lang; t: Dict["nav"] };

export function Nav({ lang, t }: Props) {
  const { theme, toggleTheme } = useUI();
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "proyectos", label: t.projects },
    { id: "lo-que-hago", label: t.skills },
    { id: "sobre-mi", label: t.about },
    { id: "contacto", label: t.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b ${
        open || scrolled ? "border-line bg-bg" : "border-transparent"
      }`}
    >
      <nav aria-label={t.main} className="mx-auto flex h-16 max-w-6xl items-center px-5">
        <a href="#inicio" className="whitespace-nowrap py-3 font-display text-lg font-semibold text-fg sm:text-xl">
          Miquel Navarrete
        </a>

        <ul className="ml-auto hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative block py-3 text-sm transition-colors ${active === l.id ? "text-fg" : "text-fg-2 hover:text-fg"}`}
              >
                {l.label}
                {active === l.id ? (
                  <motion.span layoutId="nav-active" aria-hidden className="absolute inset-x-0 bottom-2 h-0.5 bg-accent" transition={{ duration: 0.3, ease: "easeOut" }} />
                ) : null}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 md:ml-6 md:border-l md:border-line md:pl-4">
          <div role="group" aria-label={t.language} className="flex items-center text-xs">
            {langs.map((l) => (
              // <a> y no <Link>: cambiar de idioma rehace el <html> entero y, sin carga completa,
              // se perdía el tema elegido. El ancla deja al visitante en la misma sección.
              <a
                key={l}
                href={`${homeHref(l)}${active === "inicio" ? "" : `#${active}`}`}
                hrefLang={l}
                lang={l}
                aria-current={l === lang ? "true" : undefined}
                title={langLabel[l].name}
                className={`grid h-11 min-w-8 place-items-center transition-colors ${l === lang ? "font-medium text-fg" : "text-fg-3 hover:text-fg"}`}
              >
                {langLabel[l].code}
              </a>
            ))}
          </div>

          <Tip label={theme === "dark" ? t.toLight : t.toDark} align="end">
            <button
              type="button"
              onClick={(e) => toggleTheme(e.currentTarget)}
              aria-label={theme === "dark" ? t.toLight : t.toDark}
              className="grid size-11 place-items-center rounded-md text-fg-2 transition-colors hover:text-fg"
            >
              {theme === "dark" ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
            </button>
          </Tip>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t.menu}
            className="-mr-3 grid size-11 place-items-center rounded-md text-fg md:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      {open ? (
        <ul id="mobile-menu" className="mx-auto max-w-6xl px-5 pb-5 transition-[opacity,translate] duration-200 starting:-translate-y-2 starting:opacity-0 md:hidden">
          {links.map((l) => (
            <li key={l.id} className="border-t border-line first:border-t-0">
              <a href={`#${l.id}`} onClick={() => setOpen(false)} className="block py-3 text-lg text-fg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}
