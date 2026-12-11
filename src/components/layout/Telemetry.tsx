"use client";

import { useEffect, useRef, useState } from "react";
import { sectionIds, useActiveSection } from "@/lib/useActiveSection";
import type { Dict } from "@/lib/i18n";

/** HUD discreto (solo escritorio): sección activa, progreso de scroll y fps reales. */
export function Telemetry({ t }: { t: Dict["telemetry"] }) {
  const active = useActiveSection(sectionIds);
  const [fps, setFps] = useState<number | null>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const pct = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    let frames = 0;
    let last = performance.now();
    const loop = (now: number) => {
      frames++;
      if (now - last >= 1000) {
        setFps(Math.round((frames * 1000) / (now - last)));
        frames = 0;
        last = now;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // El progreso se escribe directamente en el DOM para no re-renderizar en cada scroll
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      if (pct.current) pct.current.textContent = `${String(Math.round(p * 100)).padStart(3, " ")}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const idx = sectionIds.indexOf(active as (typeof sectionIds)[number]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed bottom-4 left-4 z-40 hidden w-[208px] overflow-hidden rounded-lg border border-line bg-surface-solid/85 font-mono text-[10px] text-fg-3 shadow-[var(--shadow)] xl:block"
    >
      <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 px-3 py-2">
        <span>{t.section}</span>
        <span className="truncate text-right text-fg-2">
          <span className="text-accent">{String(idx + 1).padStart(2, "0")}</span>/{String(sectionIds.length).padStart(2, "0")} {active}
        </span>
        <span>{t.scroll}</span>
        <span ref={pct} className="whitespace-pre text-right tabular-nums text-fg-2">
          0%
        </span>
        <span>fps</span>
        <span className={`text-right tabular-nums ${fps !== null && fps < 50 ? "text-signal" : "text-ok"}`}>{fps ?? "--"}</span>
      </div>
      <span className="block h-px w-full bg-line">
        <span ref={bar} className="block h-px origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
      </span>
    </div>
  );
}
