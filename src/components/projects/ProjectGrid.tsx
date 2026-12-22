"use client";

import Image from "next/image";
import { Trophy } from "lucide-react";
import { projects, type ProjectId } from "@/content/site";
import type { Dict } from "@/lib/i18n";
import { useUI } from "@/components/providers/UIProvider";
import { ArmDemo } from "./ArmDemo";
import { ProjectSheet } from "./ProjectSheet";

type Props = { t: Dict["work"]; texts: Dict["projects"] };

const more: ProjectId[] = ["f1gest", "presupuestos", "noticias"];
const sideSizes = "(min-width: 768px) 620px, 92vw";

export function ProjectGrid({ t, texts }: Props) {
  const { openProject } = useUI();
  const live = projects.kinema.media[0];
  const summary = projects.running.media[0];

  return (
    <>
      <article>
        <div className="grid gap-x-4 gap-y-6 md:grid-cols-2">
          <div className="relative aspect-[4/3]">
            <Image src={live.src} alt={texts.kinema.media.live.alt} fill sizes="(min-width: 768px) 560px, 92vw" className="object-cover" />
          </div>
          <ArmDemo label={t.armAlt} hint={t.armHint} />
        </div>
        <div className="mt-8 grid gap-x-12 gap-y-4 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h3 className="text-[clamp(2rem,4vw,2.75rem)] leading-[1.1]">{texts.kinema.title}</h3>
            <p className="mt-2 text-fg-3">{texts.kinema.status}</p>
          </div>
          <div>
            <p className="max-w-[60ch] text-pretty text-lg leading-relaxed text-fg-2">{texts.kinema.summary}</p>
            <button type="button" onClick={() => openProject("kinema")} aria-haspopup="dialog" className="link mt-3">
              {t.more}
            </button>
          </div>
        </div>
      </article>

      <div className="mt-20 grid gap-x-6 gap-y-14 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)] lg:gap-x-10">
        <ProjectButton id="medidor" text={texts.medidor} onOpen={openProject}>
          <Measure t={t} text={texts.medidor} />
        </ProjectButton>
        <div className="space-y-14">
          <ProjectButton id="running" text={texts.running} onOpen={openProject}>
            <span className="relative block aspect-[1280/686] overflow-hidden">
              <Image src={summary.srcDark!} alt={texts.running.media.summary.alt} fill sizes={sideSizes} className="object-cover [[data-theme=light]_&]:hidden" />
              <Image src={summary.src} alt={texts.running.media.summary.alt} fill sizes={sideSizes} className="hidden object-cover [[data-theme=light]_&]:block" />
            </span>
          </ProjectButton>
          <ProjectButton id="arcade" text={texts.arcade} onOpen={openProject}>
            <span className="relative block aspect-[754/336] overflow-hidden">
              <Image src="/img/arcade/mesa.jpg" alt="" fill sizes={sideSizes} className="object-cover" />
            </span>
          </ProjectButton>
        </div>
      </div>

      <div className="mt-24 grid gap-8 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)]">
        <div>
          <h3 className="text-3xl">{t.moreHeading}</h3>
          <p className="mt-2 text-fg-2">{t.moreSub}</p>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {more.map((id) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => openProject(id)}
                aria-haspopup="dialog"
                className="group grid w-full grid-cols-[96px_minmax(0,1fr)] gap-5 py-5 text-left sm:grid-cols-[148px_minmax(0,1fr)]"
              >
                <span className="relative aspect-[16/10] self-start overflow-hidden bg-bg-2">
                  <Image src={projects[id].media[0].src} alt="" fill sizes="148px" className="object-cover object-left-top" />
                </span>
                <span>
                  <span className="flex flex-wrap items-baseline gap-x-3">
                    <span className="sweep font-display text-xl font-semibold text-fg">{texts[id].title}</span>
                    <span className="text-sm text-fg-3">{texts[id].status}</span>
                  </span>
                  <span className="mt-1 block text-pretty text-fg-2">{texts[id].summary}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ProjectSheet t={t} texts={texts} />
    </>
  );
}

function ProjectButton({
  id,
  text,
  onOpen,
  children,
}: {
  id: ProjectId;
  text: Dict["projects"][ProjectId];
  onOpen: (id: ProjectId) => void;
  children: React.ReactNode;
}) {
  const { award } = projects[id];
  return (
    <button type="button" onClick={() => onOpen(id)} aria-haspopup="dialog" className="group block w-full self-start text-left">
      {children}
      <span className="sweep mt-5 inline-block font-display text-[1.75rem] font-semibold leading-tight">{text.title}</span>
      <span className="mt-1 block text-fg-2">{text.kind}</span>
      <span className={`mt-1 text-sm ${award ? "flex items-center gap-1.5 text-signal" : "block text-fg-3"}`}>
        {award ? <Trophy className="size-3.5" aria-hidden /> : null}
        {text.status}
      </span>
    </button>
  );
}

function Measure({ t, text }: { t: Dict["work"]; text: Dict["projects"][ProjectId] }) {
  const [raw, annotated] = projects.medidor.media;
  const sizes = "(min-width: 768px) 450px, 92vw";
  // La medición dura 1,4 s a propósito: es una demo que se mira, no una transición de interfaz
  return (
    <span className="relative block aspect-[601/800] overflow-hidden">
      <Image src={raw.src} alt={text.media.raw.alt} fill sizes={sizes} className="object-cover" />
      <span className="scan-auto absolute inset-0 [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:[clip-path:inset(0_0_0%_0)] group-focus-visible:[clip-path:inset(0_0_0%_0)]">
        <Image src={annotated.src} alt={text.media.annotated.alt} fill sizes={sizes} className="object-cover" />
      </span>
      <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-cyan opacity-0 transition-[top,opacity] duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:top-full group-hover:opacity-100" />
      <span className="hint-hover absolute bottom-3 left-3 bg-black/75 px-2.5 py-1 text-sm text-white transition-opacity group-hover:opacity-0">{t.scan}</span>
    </span>
  );
}
