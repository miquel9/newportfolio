"use client";

import { MotionConfig } from "motion/react";

import { createContext, use, useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { ProjectId } from "@/content/site";

type Theme = "dark" | "light";

type UIState = {
  theme: Theme;
  toggleTheme: () => void;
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

  const toggleTheme = useCallback(() => {
    const next: Theme = getTheme() === "light" ? "dark" : "light";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };
    // Transición suave entre temas cuando el navegador lo permite
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      doc.startViewTransition(apply);
    } else apply();
  }, []);

  const openProject = useCallback((id: ProjectId) => {
    setPaletteOpen(false);
    setProject(id);
  }, []);
  const closeProject = useCallback(() => setProject(null), []);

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
