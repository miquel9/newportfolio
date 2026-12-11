"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  AtSign,
  Boxes,
  Check,
  Copy,
  CornerDownLeft,
  FolderGit2,
  Globe,
  Home,
  Layers,
  Mail,
  SunMoon,
  User,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { projectIds, projects, site } from "@/content/site";
import { homeHref, langLabel, langs, type Dict, type Lang } from "@/lib/i18n";
import { useUI } from "@/components/providers/UIProvider";

type Item = {
  id: string;
  group: keyof Dict["cmd"]["groups"];
  label: string;
  meta?: string;
  icon: LucideIcon;
  run: () => void;
};

type Props = { lang: Lang; t: Dict["cmd"]; nav: Dict["nav"]; stack: string; titles: Record<string, string> };

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

export function CommandPalette({ lang, t, nav, stack, titles }: Props) {
  const { paletteOpen, setPaletteOpen, openProject, toggleTheme } = useUI();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // Reinicia la búsqueda cada vez que se abre (ajuste de estado durante el render)
  const [prevOpen, setPrevOpen] = useState(paletteOpen);
  if (paletteOpen !== prevOpen) {
    setPrevOpen(paletteOpen);
    if (paletteOpen) {
      setQuery("");
      setActive(0);
    }
  }

  const close = () => setPaletteOpen(false);
  const scrollTo = (id: string) => {
    close();
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const items: Item[] = useMemo(
    () => [
      { id: "nav-home", group: "nav", label: t.home, icon: Home, run: () => scrollTo("inicio") },
      { id: "nav-projects", group: "nav", label: nav.projects, icon: FolderGit2, run: () => scrollTo("proyectos") },
      { id: "nav-pipeline", group: "nav", label: nav.pipeline, icon: Workflow, run: () => scrollTo("sistema") },
      { id: "nav-stack", group: "nav", label: stack, icon: Layers, run: () => scrollTo("stack") },
      { id: "nav-about", group: "nav", label: nav.about, icon: User, run: () => scrollTo("sobre-mi") },
      { id: "nav-contact", group: "nav", label: nav.contact, icon: AtSign, run: () => scrollTo("contacto") },
      ...projectIds.map<Item>((id) => ({
        id: `project-${id}`,
        group: "projects",
        label: titles[id],
        meta: projects[id].stack.slice(0, 3).join(" · "),
        icon: Boxes,
        run: () => openProject(id),
      })),
      {
        id: "copy-email",
        group: "actions",
        label: t.copyEmail,
        meta: site.email,
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(site.email).then(() => setToast(t.copied), () => {});
          close();
        },
      },
      {
        id: "theme",
        group: "actions",
        label: t.toggleTheme,
        icon: SunMoon,
        run: () => {
          close();
          toggleTheme();
        },
      },
      ...langs
        .filter((l) => l !== lang)
        .map<Item>((l) => ({
          id: `lang-${l}`,
          group: "actions",
          label: `${t.switchLang} ${langLabel[l].name}`,
          meta: langLabel[l].code,
          icon: Globe,
          run: () => {
            close();
            router.push(homeHref(l));
          },
        })),
      { id: "mail", group: "links", label: t.write, meta: site.email, icon: Mail, run: () => (window.location.href = `mailto:${site.email}`) },
      { id: "github", group: "links", label: "GitHub", meta: `@${site.handle}`, icon: ArrowUpRight, run: () => window.open(site.github, "_blank", "noopener") },
      { id: "linkedin", group: "links", label: "LinkedIn", meta: "navarretedelanuza", icon: ArrowUpRight, run: () => window.open(site.linkedin, "_blank", "noopener") },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang, t, nav, stack, titles],
  );

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return items;
    return items.filter((it) => normalize(`${it.label} ${it.meta ?? ""} ${t.groups[it.group]}`).includes(q));
  }, [items, query, t.groups]);

  // Foco al abrir; devolver el foco al cerrar
  useEffect(() => {
    if (paletteOpen) {
      lastFocus.current = document.activeElement as HTMLElement;
      requestAnimationFrame(() => input.current?.focus());
    } else lastFocus.current?.focus?.();
  }, [paletteOpen]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 1800);
    return () => window.clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[active]?.run();
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  };

  let lastGroup = "";

  return (
    <>
      <AnimatePresence>
        {paletteOpen ? (
          <motion.div key="palette" className="fixed inset-0 z-[80] flex items-start justify-center px-3 pt-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
            <div className="absolute inset-0 bg-[rgb(3_5_9/0.7)]" onClick={close} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t.title}
              onKeyDown={onKeyDown}
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -4 }}
              transition={{ type: "spring", stiffness: 500, damping: 36 }}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface-solid shadow-[0_40px_120px_-30px_rgb(0_0_0/0.8)]"
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <span className="font-mono text-sm text-accent">›</span>
                <input
                  ref={input}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  placeholder={t.placeholder}
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="cmd-list"
                  aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
                  aria-autocomplete="list"
                  className="h-14 w-full bg-transparent text-[15px] text-fg placeholder:text-fg-3 focus:outline-none"
                />
                <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] text-fg-3">esc</kbd>
              </div>

              <ul ref={list} id="cmd-list" role="listbox" aria-label={t.title} className="max-h-[min(420px,55vh)] overflow-y-auto overscroll-contain p-2">
                {filtered.length === 0 ? <li className="px-3 py-10 text-center text-sm text-fg-3">{t.empty}</li> : null}
                {filtered.map((it, i) => {
                  const header = it.group !== lastGroup ? t.groups[it.group] : null;
                  lastGroup = it.group;
                  const Icon = it.icon;
                  const isActive = i === active;
                  return (
                    <li key={it.id} role="presentation">
                      {header ? <p className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-3">{header}</p> : null}
                      <div
                        id={`cmd-${it.id}`}
                        role="option"
                        aria-selected={isActive}
                        data-index={i}
                        onMouseMove={() => setActive(i)}
                        onClick={() => it.run()}
                        className={`relative flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${isActive ? "text-fg" : "text-fg-2"}`}
                      >
                        {isActive ? <motion.span layoutId="cmd-active" className="absolute inset-0 rounded-lg border border-line bg-surface-2" transition={{ type: "spring", stiffness: 600, damping: 40 }} /> : null}
                        <Icon className={`relative size-4 shrink-0 ${isActive ? "text-accent" : "text-fg-3"}`} aria-hidden />
                        <span className="relative truncate">{it.label}</span>
                        {it.meta ? <span className="relative ml-auto truncate pl-4 font-mono text-[11px] text-fg-3">{it.meta}</span> : null}
                        {isActive ? <CornerDownLeft className="relative size-3.5 shrink-0 text-fg-3" aria-hidden /> : null}
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[10px] text-fg-3">
                <span className="flex items-center gap-1.5">
                  <kbd className="rounded border border-line px-1">↑</kbd>
                  <kbd className="rounded border border-line px-1">↓</kbd>
                  {t.hints.move}
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="rounded border border-line px-1">↵</kbd>
                  {t.hints.open}
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="rounded border border-line px-1">esc</kbd>
                  {t.hints.close}
                </span>
                <span className="ml-auto hidden sm:inline">{site.handle}@portfolio</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {toast ? (
          <motion.div
            key="toast"
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2 rounded-xl border border-line-strong bg-surface-solid px-4 py-2.5 font-mono text-xs text-fg shadow-2xl"
          >
            <Check className="size-3.5 text-ok" aria-hidden />
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
