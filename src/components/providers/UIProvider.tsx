"use client";

import { MotionConfig } from "motion/react";

import { createContext, use, useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { ProjectId } from "@/content/site";

type Theme = "dark" | "light";

type UIState = {
  theme: Theme;
  /** origin: el elemento desde el que se abre el círculo con el tema nuevo */
  toggleTheme: (origin?: Element) => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean | ((v: boolean) => boolean)) => void;
  project: ProjectId | null;
  openProject: (id: ProjectId) => void;
  closeProject: () => void;
};

const UIContext = createContext<UIState | null>(null);

const subscribeTheme = (cb: () => void) => {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
};
const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const getServerTheme = (): Theme => "dark";

export function UIProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [project, setProject] = useState<ProjectId | null>(null);

  const toggleTheme = useCallback((origin?: Element) => {
    const next: Theme = getTheme() === "light" ? "dark" : "light";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };
    const root = document.documentElement;
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }
    const box = origin?.getBoundingClientRect();
    const x = box ? box.left + box.width / 2 : window.innerWidth / 2;
    const y = box ? box.top + box.height / 2 : 0;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.dataset.themeSwitch = "";
    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 450, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
    transition.finished.finally(() => delete root.dataset.themeSwitch);
  }, []);

  const openProject = useCallback((id: ProjectId) => {
    setPaletteOpen(false);
    setProject(id);
  }, []);
  const closeProject = useCallback(() => setProject(null), []);

  useEffect(() => {
    const onLoad = () => (document.documentElement.dataset.loaded = "");
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  // Atajo global ⌘K / Ctrl+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(
    () => ({ theme, toggleTheme, paletteOpen, setPaletteOpen, project, openProject, closeProject }),
    [theme, toggleTheme, paletteOpen, project, openProject, closeProject],
  );

  // reducedMotion="user": todas las animaciones de Motion pasan a instantáneas si el sistema lo pide
  return (
    <MotionConfig reducedMotion="user">
      <UIContext value={value}>{children}</UIContext>
    </MotionConfig>
  );
}

export function useUI() {
  const ctx = use(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <UIProvider>");
  return ctx;
}
