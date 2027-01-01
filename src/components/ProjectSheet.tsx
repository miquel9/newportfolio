"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects, stopIds, type Media, type ProjectId } from "@/content/site";
import type { Dict } from "@/lib/i18n";

type Props = { id: ProjectId | null; t: Dict; onClose: () => void; onNext: (from: ProjectId) => void };

export function ProjectSheet({ id, t, onClose, onNext }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  // La ficha conserva su contenido mientras se desliza hacia fuera
  const [shown, setShown] = useState<ProjectId | null>(null);
  if (id && id !== shown) setShown(id);

  useEffect(() => {
    const d = dialog.current!;
    if (id && !d.open) d.showModal();
    if (!id && d.open) d.close();
    if (id) d.querySelector(".sheet-scroll")?.scrollTo(0, 0);
  }, [id]);

  return (
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
    >
      {shown && (
        <div className="sheet-body" data-tone={stopIds.indexOf(shown) % 2 ? "ink" : "paper"}>
          <div className="sheet-bar">
            <span>{t.ui.project}</span>
            <button type="button" onClick={() => dialog.current?.close()}>{t.ui.close} <span aria-hidden="true">✕</span></button>
          </div>
          <Content key={shown} id={shown} t={t} onNext={() => onNext(shown)} />
        </div>
      )}
    </dialog>
  );
}

function Content({ id, t, onNext }: { id: ProjectId; t: Dict; onNext: () => void }) {
  const p = t.projects[id];
  const data = projects[id];
  const scroll = useRef<HTMLDivElement>(null);
  const next = stopIds[stopIds.indexOf(id) + 1];

  // Cada bloque entra cuando llega a la vista
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute("data-in", ""); observer.unobserve(e.target); } }),
      { root: scroll.current, rootMargin: "0px 0px -8% 0px" },
    );
    scroll.current!.querySelectorAll(".enter").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const [cover, ...rest] = data.media;
  const gallery = id === "medidor" ? [] : rest;
  const text = p.media;

  return (
    <div className="sheet-scroll" ref={scroll} tabIndex={-1}>
      <h2 id="sheet-title">{p.title}</h2>
      <p className="sheet-lead">{p.summary}</p>
      {id === "medidor"
        ? <Compare before={data.media[0]} after={data.media[1]} t={t} />
        : id === "running" ? <Themed media={cover} alt={text[cover.key].alt} t={t} />
        : <Shot media={cover} label={text[cover.key].label} alt={text[cover.key].alt} first />}

      <dl className="sheet-facts">
        <div><dt>{p.status}</dt><dd>{p.kind}</dd></div>
        {p.facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}
        <div><dt>{t.ui.builtWith}</dt><dd>{data.stack.join(", ")}</dd></div>
      </dl>

      <section>
        <h3 className="enter">{t.ui.how}</h3>
        <ol className="steps">
          {p.steps.map((s) => <li key={s.title} className="enter"><h4>{s.title}</h4><p>{s.text}</p></li>)}
        </ol>
        {p.detail && <p className="sheet-detail enter">{p.detail}</p>}
      </section>

      {gallery.length > 0 && (
        <section>
          <h3 className="enter">{t.ui.screens}</h3>
          {gallery.map((m) => <Shot key={m.key} media={m} label={text[m.key].label} alt={text[m.key].alt} />)}
        </section>
      )}

      <button type="button" className="sheet-next" onClick={onNext}>
        {t.ui.next} {next === "contact" ? t.ui.writeMe : t.projects[next as ProjectId].title} <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}

const sizes = "(max-width: 900px) 92vw, 780px";

function Shot({ media, label, alt, first }: { media: Media; label: string; alt: string; first?: boolean }) {
  return (
    <figure className="shot enter">
      <div className="frame"><Image src={media.src} width={media.w} height={media.h} alt={alt} sizes={sizes} loading={first ? "eager" : "lazy"} /></div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function Themed({ media, alt, t }: { media: Media; alt: string; t: Dict }) {
  const [dark, setDark] = useState(false);
  return (
    <figure className="shot enter">
      <div className="frame"><Image src={dark ? media.srcDark! : media.src} width={media.w} height={media.h} alt={alt} sizes={sizes} loading="eager" /></div>
      <figcaption role="group" aria-label={t.ui.appTheme}>
        {t.ui.appTheme}
        {[false, true].map((v) => (
          <button key={String(v)} type="button" aria-pressed={dark === v} onClick={() => setDark(v)}>{v ? t.ui.dark : t.ui.light}</button>
        ))}
      </figcaption>
    </figure>
  );
}

function Compare({ before, after, t }: { before: Media; after: Media; t: Dict }) {
  const [at, setAt] = useState(50);
  const text = t.projects.medidor.media;
  return (
    <figure className="shot enter">
      <div className="frame compare" style={{ "--cut": `${at}%` } as React.CSSProperties}>
        <Image src={before.src} width={before.w} height={before.h} alt={text[before.key].alt} sizes={sizes} loading="eager" />
        <Image src={after.src} width={after.w} height={after.h} alt={text[after.key].alt} sizes={sizes} loading="eager" />
        <input type="range" min={0} max={100} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label={t.ui.compare} />
      </div>
      <figcaption>{t.ui.compare}</figcaption>
    </figure>
  );
}
