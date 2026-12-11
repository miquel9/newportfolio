"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Trophy } from "lucide-react";
import { projects, projectIds, type ProjectId } from "@/content/site";
import type { Dict } from "@/lib/i18n";
import { useUI } from "@/components/providers/UIProvider";
import { ProjectSheet } from "./ProjectSheet";

type Props = { t: Dict["work"]; texts: Dict["projects"] };

const areaClass: Record<string, string> = {
  hero: "md:col-span-2 lg:col-span-4 lg:row-span-2",
  tall: "md:col-span-1 lg:col-span-2 lg:row-span-2",
  wide: "md:col-span-1 lg:col-span-3",
  small: "md:col-span-1 lg:col-span-2",
};

export function ProjectGrid({ t, texts }: Props) {
  const { openProject } = useUI();
  return (
    <>
      <ul className="grid auto-rows-auto grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
        {projectIds.map((id, i) => (
          <motion.li
            key={id}
            className={areaClass[projects[id].area]}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProjectCard id={id} t={t} text={texts[id]} onOpen={() => openProject(id)} />
          </motion.li>
        ))}
      </ul>
      <ProjectSheet t={t} texts={texts} />
    </>
  );
}

function ProjectCard({ id, t, text, onOpen }: { id: ProjectId; t: Dict["work"]; text: Dict["projects"][ProjectId]; onOpen: () => void }) {
  const p = projects[id];
  const ref = useRef<HTMLButtonElement>(null);
  const big = p.area === "hero" || p.area === "tall";

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      onPointerMove={onMove}
      aria-haspopup="dialog"
      aria-label={`${text.title}. ${t.open}`}
      className="spotlight panel group flex h-full w-full flex-col overflow-hidden rounded-2xl text-left transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong active:scale-[0.995]"
    >
      {/* Cabecera mono */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-5 pt-4 font-mono text-[11px] text-fg-3">
        <span className="flex items-center gap-2">
          <span className="text-accent">{p.index}</span>
          <span className="truncate">{text.status}</span>
        </span>
        {p.award ? (
          <span className="flex shrink-0 items-center gap-1.5 text-signal">
            <Trophy className="size-3.5" aria-hidden />
            {t.award}
          </span>
        ) : (
          <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
        )}
      </div>

      {/* Media */}
      <div className={`relative z-0 mx-4 mt-3 overflow-hidden rounded-xl border border-line bg-bg-2 ${big ? "flex-1" : ""}`}>
        <CardMedia id={id} text={text} t={t} />
      </div>

      {/* Texto */}
      <div className="relative z-10 flex flex-col gap-2 px-5 pb-5 pt-4">
        <h3 className={`font-semibold tracking-tight text-fg ${big ? "text-2xl md:text-[1.75rem]" : "text-xl"}`}>{text.title}</h3>
        <p className="text-sm text-fg-2">{text.kind}</p>
        {big ? <p className="mt-1 max-w-[60ch] text-pretty text-[15px] leading-relaxed text-fg-2">{text.summary}</p> : null}
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-fg-3">
          {p.stack.map((s, i) => (
            <span key={s}>
              {i > 0 ? <span className="px-1.5 text-line-strong">/</span> : null}
              {s}
            </span>
          ))}
        </p>
      </div>
    </button>
  );
}

function CardMedia({ id, text, t }: { id: ProjectId; text: Dict["projects"][ProjectId]; t: Dict["work"] }) {
  const p = projects[id];
  const m = p.media[0];
  const alt = text.media[m.key]?.alt ?? "";

  if (id === "medidor") {
    const a = p.media[1];
    return (
      <div className="relative aspect-[601/700] h-full w-full lg:aspect-auto lg:min-h-[420px]">
        <Image src={m.src} alt={alt} fill sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 92vw" className="object-cover object-[50%_45%]" />
        {/* La versión anotada se revela con una línea de escaneo */}
        <div className="scan-auto absolute inset-0 [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:[clip-path:inset(0_0_0%_0)] group-focus-visible:[clip-path:inset(0_0_0%_0)]">
          <Image src={a.src} alt={text.media[a.key]?.alt ?? ""} fill sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 92vw" className="object-cover object-[50%_45%]" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-cyan shadow-[0_0_16px_2px_var(--cyan)] opacity-0 transition-[top,opacity] duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:top-full group-hover:opacity-100" />
        <span className="hint-hover absolute bottom-3 left-3 rounded-md bg-black/70 px-2 py-1 font-mono text-[10px] text-white/90 transition-opacity group-hover:opacity-0">
          {t.scan}
        </span>
      </div>
    );
  }

  if (id === "kinema") {
    return (
      <div className="relative aspect-[605/455] h-full w-full lg:aspect-auto lg:min-h-[380px]">
        <Image src={m.src} alt={alt} fill sizes="(min-width: 1024px) 720px, 92vw" className="object-cover object-[50%_60%] saturate-[0.85] transition-transform duration-700 group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(5_7_11/0.75))]" />
        <div aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute inset-x-0 top-0 h-[14%] animate-scan bg-gradient-to-b from-transparent via-[rgb(56_217_240/0.2)] to-transparent" />
        </div>
        <dl className="absolute inset-x-4 bottom-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-white/90">
          {text.metrics.map((mt) => (
            <div key={mt.k} className="flex items-baseline gap-2">
              <dt className="uppercase tracking-wider text-white/50">{mt.k}</dt>
              <dd>{mt.v}</dd>
            </div>
          ))}
        </dl>
        <span aria-hidden className="brackets absolute inset-3 opacity-60 transition-opacity group-hover:opacity-100" />
      </div>
    );
  }

  const isRunning = id === "running";
  return (
    <div className="relative aspect-[16/9] w-full">
      {isRunning && m.srcDark ? (
        <>
          <Image src={m.srcDark} alt={alt} fill sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 92vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] [[data-theme=light]_&]:hidden" />
          <Image src={m.src} alt={alt} fill sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 92vw" className="hidden object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] [[data-theme=light]_&]:block" />
        </>
      ) : (
        <Image
          src={m.src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 92vw"
          className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${id === "noticias" ? "object-left" : "object-top"}`}
        />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgb(5_7_11/0.35))]" />
    </div>
  );
}
