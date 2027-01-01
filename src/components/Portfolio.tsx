"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import type { Stage, StageOptions } from "@/components/stage/engine";
import { projects, site, stopIds, type ProjectId, type StopId } from "@/content/site";
import { homeHref, htmlLang, langLabel, langs, type Dict, type Lang } from "@/lib/i18n";
import { ContactForm } from "./ContactForm";
import { ProjectSheet } from "./ProjectSheet";

const isProject = (id: StopId): id is ProjectId => id !== "intro" && id !== "contact";
const last = stopIds.length - 1;
// Alto de una parada. No vale innerHeight: en móvil crece al esconderse la barra del navegador
const stopHeight = () => document.querySelector<HTMLElement>(".scroller > div")!.offsetHeight;
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Portfolio({ lang, t }: { lang: Lang; t: Dict }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const hud = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [state, setState] = useState<"loading" | "ready" | "flat">("loading");
  const [open, setOpen] = useState<ProjectId | null>(null);
  const current = stopIds[index];

  const nameOf = (id: StopId) => (id === "intro" ? t.ui.intro : id === "contact" ? t.ui.contact : t.projects[id].short);

  const go = useCallback((to: number) => {
    const target = Math.min(last, Math.max(0, to));
    window.scrollTo({ top: target * stopHeight(), behavior: reducedMotion() ? "instant" : "smooth" });
  }, []);

  useEffect(() => {
    let cancelled = false;
    let lost = false;
    // Si el escenario tarda demasiado se enseñan las fotos, y se cambia a él en cuanto esté
    const patience = setTimeout(() => setState((s) => (s === "loading" ? "flat" : s)), 7000);
    // Opera no siempre mezcla bien el texto con el canvas que tiene debajo: ahí lleva un color normal
    if (/OPR\/|OPT\/|OPX\/|OPiOS|Opera/.test(navigator.userAgent)) hud.current?.setAttribute("data-plain", "");
    (async () => {
      try {
        const [{ createStage }, { default: fontData }] = await Promise.all([
          import("@/components/stage/engine"),
          import("@/content/archivo-3d.json"),
          document.fonts.ready,
        ]);
        if (cancelled || !canvas.current) return;
        const labels = Object.fromEntries(
          stopIds.map((id) => [id, id === "intro" ? site.name : id === "contact" ? t.contact.heading : t.projects[id].stage]),
        ) as Record<StopId, string>;
        stage.current = createStage(canvas.current, {
          labels,
          fontData: fontData as unknown as StageOptions["fontData"],
          reduced: reducedMotion(),
          onReady: () => {
            stage.current?.go(indexRef.current);
            if (!lost) setState("ready");
          },
          onLost: () => {
            lost = true;
            setState("flat");
          },
        });
      } catch {
        // Sin WebGL la página sigue funcionando, con fotos en lugar del escenario
        if (!cancelled) setState("flat");
      }
    })();
    return () => {
      cancelled = true;
      clearTimeout(patience);
      stage.current?.dispose();
      stage.current = null;
    };
  }, [t]);

  // El scroll del navegador manda: la parada es la pantalla en la que está
  useEffect(() => {
    const onScroll = () => {
      const at = window.scrollY / stopHeight();
      hud.current?.style.setProperty("--at", String(Math.min(last, Math.max(0, at))));
      const next = Math.min(last, Math.max(0, Math.round(at)));
      if (next === indexRef.current) return;
      indexRef.current = next;
      setIndex(next);
      stage.current?.go(next);
      history.replaceState(null, "", next ? `#${stopIds[next]}` : location.pathname);
    };
    const fromHash = stopIds.indexOf(location.hash.slice(1) as StopId);
    if (fromHash > 0) window.scrollTo({ top: fromHash * stopHeight(), behavior: "instant" });
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Un gesto de rueda o trackpad avanza una parada. La inercia que llega después se ignora.
    let heading: { to: number; until: number } | null = null;
    let lastWheel = 0;
    let lastSize = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      const now = e.timeStamp;
      const size = Math.abs(e.deltaY);
      const fresh = now - lastWheel > 160 || size > lastSize * 1.6 + 8;
      lastWheel = now;
      lastSize = size;
      if (heading && now < heading.until && Math.abs(window.scrollY - heading.to * stopHeight()) > 2) return;
      if (size < 4 || !fresh) return;
      const to = Math.min(last, Math.max(0, indexRef.current + Math.sign(e.deltaY)));
      heading = { to, until: now + 1200 };
      go(to);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || document.querySelector("dialog[open]")) return;
      if ((e.target as HTMLElement).closest("input, textarea, [role=slider]")) return;
      const onControl = (e.target as HTMLElement).closest("button, a");
      const to: Record<string, number> = {
        ArrowDown: indexRef.current + 1, PageDown: indexRef.current + 1, ArrowRight: indexRef.current + 1,
        ArrowUp: indexRef.current - 1, PageUp: indexRef.current - 1, ArrowLeft: indexRef.current - 1,
        Home: 0, End: last,
      };
      if (e.key === " " && !onControl) to[" "] = indexRef.current + (e.shiftKey ? -1 : 1);
      if (!(e.key in to)) return;
      e.preventDefault();
      go(to[e.key]);
    };
    const onResize = () => window.scrollTo({ top: indexRef.current * stopHeight(), behavior: "instant" });
    let width = window.innerWidth;
    const onWidth = () => {
      // En móvil la altura cambia al esconderse la barra del navegador: ahí no hay que recolocar
      if (window.innerWidth === width && matchMedia("(pointer: coarse)").matches) return;
      width = window.innerWidth;
      onResize();
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onWidth);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onWidth);
    };
  }, [go]);

  const show = useCallback((id: ProjectId | null) => {
    setOpen(id);
    stage.current?.shift(Boolean(id));
    if (tip.current) tip.current.hidden = true;
  }, []);

  const openNext = (from: ProjectId) => {
    const next = stopIds.indexOf(from) + 1;
    const id = stopIds[next];
    window.scrollTo({ top: next * stopHeight(), behavior: "instant" });
    show(isProject(id) ? id : null);
  };

  const drag = useRef<{ x: number; startX: number; startY: number; time: number; moved: boolean } | null>(null);
  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, startX: e.clientX, startY: e.clientY, time: e.timeStamp, moved: false };
    stage.current?.grab();
  };
  const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = stage.current;
    if (!s) return;
    if (e.pointerType === "mouse") s.point(e.clientX, e.clientY);
    const d = drag.current;
    if (d) {
      if (Math.abs(e.clientX - d.startX) > 6) d.moved = true;
      s.drag(e.clientX - d.x, e.timeStamp - d.time);
      d.x = e.clientX;
      d.time = e.timeStamp;
    }
    if (e.pointerType !== "mouse" || !tip.current) return;
    const over = !d?.moved && isProject(current) && s.hit(e.clientX, e.clientY);
    tip.current.hidden = !over;
    tip.current.style.translate = `${e.clientX + 16}px ${e.clientY + 18}px`;
    e.currentTarget.style.cursor = d ? "grabbing" : over ? "pointer" : "grab";
  };
  const onPointerUp = (e: PointerEvent<HTMLCanvasElement>) => {
    const d = drag.current;
    drag.current = null;
    stage.current?.release();
    const tapped = d && !d.moved && Math.abs(e.clientY - d.startY) < 8;
    if (e.type === "pointerup" && tapped && isProject(current) && stage.current?.hit(e.clientX, e.clientY)) show(current);
  };

  const scrub = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    go(Math.floor(((e.clientX - box.left) / box.width) * stopIds.length));
  };

  return (
    <>
      <div className="scroller" aria-hidden="true">
        {stopIds.map((id) => <div key={id} />)}
      </div>

      <div className="stage" data-state={state}>
        <canvas
          ref={canvas}
          aria-hidden="true"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={() => {
            stage.current?.leave();
            if (tip.current) tip.current.hidden = true;
          }}
        />
        {state !== "ready" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="flat" src={isProject(current) ? projects[current].media[0].src : "/img/miquel.webp"} alt="" />
        )}
      </div>

      <div ref={hud} className="hud" data-state={state} data-tone={index % 2 ? "paper" : "ink"} data-covered={open ? "" : undefined}>
        <header className="top">
          <a href="#intro" onClick={(e) => { e.preventDefault(); go(0); }}>{site.name}</a>
          <nav aria-label={t.ui.contacts}>
            <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </nav>
          <nav aria-label={t.ui.language} className="langs">
            {langs.map((l) => (
              <a
                key={l}
                href={homeHref(l)}
                hrefLang={htmlLang[l]}
                lang={htmlLang[l]}
                title={langLabel[l].name}
                aria-current={l === lang ? "page" : undefined}
                onClick={(e) => { e.currentTarget.href = homeHref(l) + location.hash; }}
              >
                {langLabel[l].code}
              </a>
            ))}
          </nav>
        </header>

        <main id="main">
          {stopIds.map((id, i) => (
            <section key={id} className="panel" data-on={i === index || undefined} data-stop={id} aria-label={nameOf(id)}>
              {id === "intro" && <Intro t={t} onStart={() => go(1)} />}
              {isProject(id) && <ProjectPanel id={id} t={t} onOpen={() => show(id)} />}
              {id === "contact" && (
                <>
                  <div className="left">
                    <h2 className="headline">{t.contact.heading}</h2>
                    <p className="note">{t.contact.sub}</p>
                  </div>
                  <div className="right"><ContactForm t={t.contact} /></div>
                </>
              )}
            </section>
          ))}
        </main>

        {index === 0 && <p className="cue" aria-hidden="true"><span className="mouse" /><span className="by-mouse">{t.ui.scroll}</span><span className="by-touch">{t.ui.swipe}</span></p>}
        {index > 0 && (
          <button type="button" className="next" onClick={() => go(index === last ? 0 : index + 1)}>
            {index === last
              ? <>{t.ui.back} <span aria-hidden="true">↑</span></>
              : <>{t.ui.next} {stopIds[index + 1] === "contact" ? t.ui.writeMe : nameOf(stopIds[index + 1])} <span aria-hidden="true">↓</span></>}
          </button>
        )}

        <nav className="rail" aria-label={t.ui.stops}>
          <div
            className="track"
            aria-hidden="true"
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); scrub(e); }}
            onPointerMove={(e) => { if (e.buttons) scrub(e); }}
          >
            <span className="knob" />
          </div>
          <ol>
            {stopIds.map((id, i) => (
              <li key={id}>
                <button type="button" aria-current={i === index ? "step" : undefined} onClick={() => go(i)}>{nameOf(id)}</button>
              </li>
            ))}
          </ol>
        </nav>
        <div ref={tip} className="tip" hidden aria-hidden="true">{t.ui.open}</div>
      </div>

      <ProjectSheet id={open} t={t} onClose={() => show(null)} onNext={openNext} />
    </>
  );
}

function Intro({ t, onStart }: { t: Dict; onStart: () => void }) {
  return (
    <>
      <div className="left">
        <h1 className="lead"><span className="sr">{site.name}. </span>{t.intro.lead}</h1>
        <p className="note">{t.intro.note}</p>
        <div className="begin">
          <button type="button" className="pill" onClick={onStart}>{t.intro.start} <span aria-hidden="true">↓</span></button>
          <span className="hint">{t.intro.hint}</span>
        </div>
      </div>
      <div className="right">
        <h2 className="label">{t.intro.pathHeading}</h2>
        <ul className="dashes">
          {t.intro.path.map((p) => (
            <li key={p.title}><strong>{p.title}</strong><span>{p.text}</span><small>{p.when}</small></li>
          ))}
        </ul>
      </div>
    </>
  );
}

function ProjectPanel({ id, t, onOpen }: { id: ProjectId; t: Dict; onOpen: () => void }) {
  const p = t.projects[id];
  return (
    <>
      <div className="left">
        <h2 className="sr">{p.title}</h2>
        <p className="headline" aria-label={p.headline}>
          {p.headline.split(" ").map((word, w) => (
            <span key={w} className="word" aria-hidden="true">
              {[...word].map((c, i) => <span key={i} style={{ animationDelay: `${0.45 + (w * 4 + i) * 0.03}s` }}>{c}</span>)}
            </span>
          ))}
        </p>
        <p className="role">{p.status}</p>
        <p className="about">{p.kind}</p>
        <p className="work">{p.summary}</p>
      </div>
      <div className="right">
        <h3 className="label did">{t.ui.did}</h3>
        <ul className="dashes did">{p.did.map((d) => <li key={d}>{d}</li>)}</ul>
        <h3 className="label stack">{t.ui.builtWith}</h3>
        <p className="stack">{projects[id].stack.join(", ")}</p>
        <button type="button" className="pill open" onClick={onOpen}>{t.ui.open}</button>
      </div>
    </>
  );
}
