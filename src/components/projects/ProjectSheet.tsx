"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Trophy, X } from "lucide-react";
import { projectIds, projects, type ProjectId } from "@/content/site";
import type { Dict } from "@/lib/i18n";
import { useUI } from "@/components/providers/UIProvider";

type Props = { t: Dict["work"]; texts: Dict["projects"] };

export function ProjectSheet({ t, texts }: Props) {
  const { project, openProject, closeProject } = useUI();
  const reduce = useReducedMotion();
  const lastFocus = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Bloqueo de scroll, Escape, foco inicial y devolución del foco
  useEffect(() => {
    if (!project) return;
    lastFocus.current ??= document.activeElement as HTMLElement;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProject();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, closeProject]);

  useEffect(() => {
    if (project) panel.current?.focus();
    else if (lastFocus.current) {
      lastFocus.current.focus?.();
      lastFocus.current = null;
    }
  }, [project]);

  const idx = project ? projectIds.indexOf(project) : -1;
  const go = (d: number) => openProject(projectIds[(idx + d + projectIds.length) % projectIds.length]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div key="sheet" className="fixed inset-0 z-[70]" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <motion.div
            className="absolute inset-0 bg-[rgb(3_5_9/0.72)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProject}
          />
          <motion.div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sheet-title"
            className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col overflow-hidden rounded-t-2xl border border-line-strong bg-surface-solid shadow-2xl outline-none md:inset-y-3 md:left-auto md:right-3 md:max-h-none md:w-[min(720px,calc(100vw-1.5rem))] md:rounded-2xl"
            initial={reduce ? { opacity: 0 } : { x: 0, y: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0, y: 0 }}
            exit={reduce ? { opacity: 0 } : { y: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
            style={{}}
          >
            <SheetBody key={project} id={project} t={t} text={texts[project]} onClose={closeProject} onPrev={() => go(-1)} onNext={() => go(1)} nextTitle={texts[projectIds[(idx + 1) % projectIds.length]].title} />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function SheetBody({
  id,
  t,
  text,
  onClose,
  onPrev,
  onNext,
  nextTitle,
}: {
  id: ProjectId;
  t: Dict["work"];
  text: Dict["projects"][ProjectId];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  nextTitle: string;
}) {
  const p = projects[id];
  const [tab, setTab] = useState(0);
  const [dark, setDark] = useState(true);
  const tabsId = useId();
  const media = p.media[tab];
  const hasDark = p.media.some((m) => m.srcDark);
  const src = dark && media.srcDark ? media.srcDark : media.src;

  return (
    <>
      <header className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 font-mono text-[11px] text-fg-3">
        <span className="flex min-w-0 items-center gap-2">
          <span className="text-accent">{p.index}</span>
          <span className="text-line-strong">/</span>
          <span className="truncate">{text.status}</span>
        </span>
        <div className="flex items-center gap-1">
          <button type="button" onClick={onPrev} aria-label={t.prev} className="grid size-8 place-items-center rounded-lg text-fg-2 hover:bg-surface-2 hover:text-fg">
            <ArrowLeft className="size-4" aria-hidden />
          </button>
          <button type="button" onClick={onNext} aria-label={t.next} className="grid size-8 place-items-center rounded-lg text-fg-2 hover:bg-surface-2 hover:text-fg">
            <ArrowRight className="size-4" aria-hidden />
          </button>
          <button type="button" onClick={onClose} aria-label={t.close} className="ml-1 flex h-8 items-center gap-1.5 rounded-lg border border-line px-2 text-fg-2 hover:border-line-strong hover:text-fg">
            <X className="size-3.5" aria-hidden />
            <kbd className="text-[10px]">esc</kbd>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="px-5 pb-6 pt-6 md:px-8">
          {p.award ? (
            <p className="mb-3 flex items-center gap-2 font-mono text-xs text-signal">
              <Trophy className="size-4" aria-hidden />
              {text.status}
            </p>
          ) : null}
          <h2 id="sheet-title" className="text-3xl font-semibold tracking-tight md:text-4xl">
            {text.title}
          </h2>
          <p className="mt-2 text-lg text-fg-2">{text.kind}</p>
        </div>

        {/* Galería */}
        <div className="px-5 md:px-8">
          <div className="overflow-hidden rounded-xl border border-line bg-bg-2">
            <div className="relative w-full" style={{ aspectRatio: `${media.w} / ${media.h}`, maxHeight: "58vh" }}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={src} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  <Image src={src} alt={text.media[media.key]?.alt ?? ""} fill sizes="(min-width: 768px) 660px, 100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>
            {p.media.length > 1 || hasDark ? (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-2 py-2">
                {p.media.length > 1 ? (
                  <div role="tablist" aria-label={t.screens} className="flex flex-wrap gap-1">
                    {p.media.map((m, i) => (
                      <button
                        key={m.key}
                        role="tab"
                        id={`${tabsId}-${i}`}
                        aria-selected={tab === i}
                        onClick={() => setTab(i)}
                        className={`relative rounded-md px-2.5 py-1.5 font-mono text-[11px] transition-colors ${tab === i ? "text-fg" : "text-fg-3 hover:text-fg-2"}`}
                      >
                        {tab === i ? <motion.span layoutId={`${tabsId}-pill`} className="absolute inset-0 rounded-md bg-surface-2" /> : null}
                        <span className="relative">{text.media[m.key]?.label}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <span />
                )}
                {hasDark && media.srcDark ? (
                  <div role="group" aria-label={t.appTheme} className="flex rounded-md border border-line p-0.5 font-mono text-[11px]">
                    {[
                      { v: false, l: t.light },
                      { v: true, l: t.dark },
                    ].map((o) => (
                      <button
                        key={o.l}
                        type="button"
                        aria-pressed={dark === o.v}
                        onClick={() => setDark(o.v)}
                        className={`rounded px-2 py-1 ${dark === o.v ? "bg-surface-2 text-fg" : "text-fg-3 hover:text-fg-2"}`}
                      >
                        {o.l}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        <div className="grid gap-8 px-5 py-8 md:grid-cols-[minmax(0,1fr)_200px] md:px-8">
          <div className="space-y-4 text-pretty text-[17px] leading-relaxed text-fg-2">
            <p>{text.summary}</p>
            {text.detail ? <p>{text.detail}</p> : null}
          </div>
          <div className="space-y-6 font-mono text-xs">
            {text.metrics.length ? (
              <dl className="space-y-2">
                {text.metrics.map((m) => (
                  <div key={m.k} className="flex justify-between gap-4 border-b border-line pb-2">
                    <dt className="uppercase tracking-wider text-fg-3">{m.k}</dt>
                    <dd className="text-right text-fg">{m.v}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <div>
              <p className="mb-2 uppercase tracking-wider text-fg-3">{t.stack}</p>
              <ul className="space-y-1.5 text-fg-2">
                {p.stack.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="size-1 rounded-full bg-accent" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="group flex w-full items-center justify-between border-t border-line px-5 py-5 text-left transition-colors hover:bg-surface-2 md:px-8"
        >
          <span>
            <span className="block font-mono text-[11px] uppercase tracking-wider text-fg-3">{t.next}</span>
            <span className="mt-1 block text-lg font-medium">{nextTitle}</span>
          </span>
          <ArrowRight className="size-5 text-fg-2 transition-transform group-hover:translate-x-1" aria-hidden />
        </button>
      </div>
    </>
  );
}
