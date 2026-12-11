"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Command, Moon, Sun } from "lucide-react";
import { useUI } from "@/components/providers/UIProvider";
import { homeHref, langLabel, langs, type Dict, type Lang } from "@/lib/i18n";
import { sectionIds, useActiveSection } from "@/lib/useActiveSection";

type Props = { lang: Lang; t: Dict["nav"] };

export function Nav({ lang, t }: Props) {
  const { theme, toggleTheme, setPaletteOpen } = useUI();
  const active = useActiveSection(sectionIds);

  const links = [
    { id: "proyectos", label: t.projects },
    { id: "sistema", label: t.pipeline },
    { id: "sobre-mi", label: t.about },
    { id: "contacto", label: t.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-14 max-w-6xl items-center gap-2 rounded-2xl border border-line bg-surface-solid/80 pl-2 pr-2 shadow-[var(--shadow)] backdrop-blur-md supports-[not(backdrop-filter:blur(1px))]:bg-surface-solid"
      >
        <a href="#inicio" className="group flex items-center gap-2.5 rounded-xl px-2 py-1.5" aria-label="Miquel Navarrete, inicio">
          <span className="relative grid size-8 place-items-center overflow-hidden rounded-lg bg-accent font-mono text-[13px] font-semibold text-accent-ink">
            mn
            <span className="absolute inset-x-0 bottom-0 h-px bg-white/40" />
          </span>
          <span className="hidden font-medium tracking-tight sm:inline">Miquel Navarrete</span>
        </a>

        <ul className="ml-auto hidden items-center md:flex">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id} className="relative">
                <a
                  href={`#${l.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative z-10 block rounded-lg px-3 py-2 text-sm transition-colors ${isActive ? "text-fg" : "text-fg-2 hover:text-fg"}`}
                >
                  {l.label}
                </a>
                {isActive ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-surface-2"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-1.5 md:ml-3">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="group flex h-9 items-center gap-2 rounded-lg border border-line bg-surface-2 px-2.5 text-sm text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
            aria-label={t.command}
            aria-keyshortcuts="Meta+K Control+K"
          >
            <span className="hidden lg:inline">{t.command}</span>
            <kbd className="flex items-center gap-0.5 rounded-md border border-line bg-bg px-1.5 py-0.5 font-mono text-[11px] text-fg-2">
              <Command className="size-3" aria-hidden />K
            </kbd>
          </button>

          <div role="group" aria-label={t.language} className="flex h-9 items-center rounded-lg border border-line bg-surface-2 p-0.5">
            {langs.map((l) => (
              <Link
                key={l}
                href={homeHref(l)}
                hrefLang={l}
                lang={l}
                aria-current={l === lang ? "true" : undefined}
                title={langLabel[l].name}
                className={`rounded-md px-1.5 py-1 font-mono text-[11px] transition-colors sm:px-2 ${
                  l === lang ? "bg-bg text-fg" : "text-fg-3 hover:text-fg"
                }`}
              >
                {langLabel[l].code}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.toLight : t.toDark}
            className="grid size-9 place-items-center rounded-lg border border-line bg-surface-2 text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
          >
            <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
              {theme === "dark" ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
            </motion.span>
          </button>
        </div>
      </nav>
    </header>
  );
}
