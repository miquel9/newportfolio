"use client";

import Image from "next/image";
import { Trophy } from "lucide-react";
import { projectIds, projects, type ProjectId } from "@/content/site";
import type { Dict } from "@/lib/i18n";
import { useUI } from "@/components/providers/UIProvider";
import { ProjectSheet } from "./ProjectSheet";

type Props = { t: Dict["work"]; texts: Dict["projects"] };

const featured = projectIds.filter((id) => projects[id].layout !== "more");
const more = projectIds.filter((id) => projects[id].layout === "more");

const spanClass = {
  lead: "md:col-span-2 lg:col-span-4 lg:row-span-2",
  tall: "lg:col-span-2 lg:row-span-2",
  wide: "lg:col-span-3",
  more: "",
} as const;

export function ProjectGrid({ t, texts }: Props) {
  const { openProject } = useUI();

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {featured.map((id) => (
          <li key={id} className={`${spanClass[projects[id].layout]} md:max-lg:last:col-span-2`}>
            <FeaturedCard id={id} t={t} text={texts[id]} onOpen={() => openProject(id)} />
          </li>
        ))}
      </ul>

      <div className="mt-20 grid gap-8 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)]">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">{t.moreHeading}</h3>
          <p className="mt-2 text-fg-2">{t.moreSub}</p>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {more.map((id) => {
            const p = projects[id];
            const text = texts[id];
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => openProject(id)}
                  aria-haspopup="dialog"
                  className="group grid w-full grid-cols-[96px_minmax(0,1fr)] gap-5 py-5 text-left sm:grid-cols-[148px_minmax(0,1fr)]"
                >
                  <span className="relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-bg-2">
                    <Image src={p.media[0].src} alt="" fill sizes="148px" className="object-cover object-left-top" />
                  </span>
                  <span>
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span className="text-lg font-medium text-fg underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-fg-3">
                        {text.title}
                      </span>
                      <span className="text-sm text-fg-3">{text.status}</span>
                    </span>
                    <span className="mt-1 block text-pretty text-fg-2">{text.summary}</span>
                    <span className="mt-2 block font-mono text-xs text-fg-3">{p.stack.join(", ")}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <ProjectSheet t={t} texts={texts} />
    </>
  );
}

function FeaturedCard({ id, t, text, onOpen }: { id: ProjectId; t: Dict["work"]; text: Dict["projects"][ProjectId]; onOpen: () => void }) {
  const p = projects[id];
  const tall = p.layout === "lead" || p.layout === "tall";

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-line bg-surface-solid text-left transition-colors hover:border-line-strong"
    >
      <div className={`relative overflow-hidden border-b border-line bg-bg-2 ${tall ? "flex-1" : ""}`}>
        <CardMedia id={id} text={text} t={t} />
      </div>
      <div className="p-5">
        <h3 className={`font-semibold tracking-tight ${p.layout === "lead" ? "text-[1.75rem]" : "text-xl"}`}>{text.title}</h3>
        <p className="mt-1 text-fg-2">{text.kind}</p>
        {p.layout === "lead" ? <p className="mt-3 max-w-[62ch] text-pretty leading-relaxed text-fg-2">{text.summary}</p> : null}
        <p className={`mt-3 text-sm ${p.award ? "flex items-center gap-1.5 text-signal" : "text-fg-3"}`}>
          {p.award ? <Trophy className="size-3.5" aria-hidden /> : null}
          {text.status}
        </p>
      </div>
    </button>
  );
}

function CardMedia({ id, text, t }: { id: ProjectId; text: Dict["projects"][ProjectId]; t: Dict["work"] }) {
  const p = projects[id];

  if (id === "medidor") {
    const [raw, annotated] = p.media;
    return (
      <div className="relative aspect-[601/700] h-full w-full lg:aspect-auto lg:min-h-[440px]">
        <Image src={raw.src} alt={text.media[raw.key].alt} fill sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 92vw" className="object-cover object-[50%_45%]" />
        {/* La foto medida se descubre con una línea de escaneo: en táctil se reproduce sola (.scan-auto) */}
        <div className="scan-auto absolute inset-0 [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:[clip-path:inset(0_0_0%_0)] group-focus-visible:[clip-path:inset(0_0_0%_0)]">
          <Image src={annotated.src} alt={text.media[annotated.key].alt} fill sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 92vw" className="object-cover object-[50%_45%]" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-cyan opacity-0 transition-[top,opacity] duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:top-full group-hover:opacity-100" />
        <span className="hint-hover absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 text-xs text-white/90 transition-opacity group-hover:opacity-0">
          {t.scan}
        </span>
      </div>
    );
  }

  // La medición dura 1,4 s a propósito: es una demo que se mira, no una transición de interfaz.
  // En la tarjeta de Kinema va la pantalla de calibración; la foto en vivo ya está en la portada.
  const m = id === "kinema" ? p.media[1] : p.media[0];
  const sizes = p.layout === "lead" ? "(min-width: 1024px) 740px, 92vw" : "(min-width: 1024px) 560px, (min-width: 768px) 45vw, 92vw";

  if (m.srcDark) {
    return (
      <div className="relative aspect-[16/9] w-full">
        <Image src={m.srcDark} alt={text.media[m.key].alt} fill sizes={sizes} className="object-cover object-top [[data-theme=light]_&]:hidden" />
        <Image src={m.src} alt={text.media[m.key].alt} fill sizes={sizes} className="hidden object-cover object-top [[data-theme=light]_&]:block" />
      </div>
    );
  }

  return (
    <div className={`relative w-full ${p.layout === "lead" ? "aspect-[4/3] h-full lg:aspect-auto lg:min-h-[400px]" : "aspect-[16/9]"}`}>
      <Image src={m.src} alt={text.media[m.key].alt} fill sizes={sizes} className="object-cover object-top" />
    </div>
  );
}
