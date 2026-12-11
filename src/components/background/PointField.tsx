"use client";

import { useEffect, useRef } from "react";

/**
 * Fondo vivo: un terreno de puntos (estilo nube LiDAR) visto en perspectiva.
 * - El terreno avanza despacio y acelera con el scroll.
 * - El cursor levanta e ilumina los puntos cercanos.
 * - De vez en cuando aparece una "detección" con su caja y su confianza.
 * Canvas 2D, densidad adaptada al tamaño de pantalla, DPR limitado, se pausa
 * cuando la pestaña no está visible y respeta prefers-reduced-motion.
 */

type RGB = [number, number, number];

const parseColor = (value: string): RGB => {
  const v = value.trim();
  if (v.startsWith("#")) {
    const hex = v.length === 4 ? v.replace(/#(.)(.)(.)/, "#$1$1$2$2$3$3") : v;
    const n = parseInt(hex.slice(1, 7), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const m = v.match(/\d+(\.\d+)?/g);
  return m ? [Number(m[0]), Number(m[1]), Number(m[2])] : [80, 130, 255];
};

type Target = { col: number; row: number; born: number; life: number; score: string };

export function PointField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    let colors = { a: [75, 132, 255] as RGB, b: [56, 217, 240] as RGB, s: [255, 178, 36] as RGB, light: false };
    const readColors = () => {
      const cs = getComputedStyle(root);
      colors = {
        a: parseColor(cs.getPropertyValue("--accent")),
        b: parseColor(cs.getPropertyValue("--cyan")),
        s: parseColor(cs.getPropertyValue("--signal")),
        light: root.dataset.theme === "light",
      };
    };
    readColors();

    let w = 0;
    let h = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const small = w < 768;
      cols = small ? 52 : 100;
      rows = small ? 40 : 60;
    };
    resize();

    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      if (mouse.x < -999) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
    };
    const onLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };

    let scrollY = window.scrollY;
    let scrollVel = 0;
    let lastScroll = scrollY;
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const targets: Target[] = [];
    const spawnTarget = (t: number) => {
      targets.push({
        col: Math.floor(cols * (0.2 + Math.random() * 0.6)),
        row: Math.floor(rows * (0.35 + Math.random() * 0.5)),
        born: t,
        life: 2600 + Math.random() * 1800,
        score: (0.82 + Math.random() * 0.17).toFixed(2),
      });
    };
    let nextSpawn = 1200;

    const DEPTH = 9;
    const NEAR = 0.6;
    let travel = 0;
    let raf = 0;
    let last = performance.now();
    let running = true;

    const height = (x: number, z: number, t: number) =>
      Math.sin(x * 0.75 + t * 0.45) * 0.32 +
      Math.sin(z * 0.85 - t * 0.6) * 0.26 +
      Math.sin((x + z) * 1.7 + t * 0.9) * 0.12 +
      Math.cos(x * 2.3 - z * 1.3) * 0.06;

    const frame = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const t = now / 1000;

      // Suavizado del cursor y velocidad de scroll
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      const ds = scrollY - lastScroll;
      lastScroll = scrollY;
      scrollVel += (ds - scrollVel) * 0.1;
      travel += dt * 0.00018 + scrollVel * 0.0022;

      ctx.clearRect(0, 0, w, h);

      const horizon = h * 0.42;
      const camH = 1.35;
      const f = Math.max(w, h) * 0.62;
      const cx = w / 2;
      const spanX = w < 768 ? 4.2 : 7.5;
      const sigma2 = (Math.min(w, h) * 0.16) ** 2;
      const [ar, ag, ab] = colors.a;
      const [br, bg, bb] = colors.b;
      const baseAlpha = colors.light ? 0.75 : 1;
      const travelWrap = ((travel % (DEPTH / rows)) + DEPTH / rows) % (DEPTH / rows);
      const rowOffset = Math.floor(travel / (DEPTH / rows));

      // Guardamos la posición en pantalla de los puntos que tienen detección
      const tpos: Record<string, [number, number, number]> = {};
      const wanted = new Set(targets.map((tg) => `${tg.col}:${tg.row}`));

      for (let r = rows - 1; r >= 0; r--) {
        const z = NEAR + (r / rows) * DEPTH - travelWrap;
        if (z <= 0.2) continue;
        const worldZ = (r + rowOffset) * (DEPTH / rows);
        const depthFade = Math.min(1, (z - 0.2) / 0.8) * (1 - z / (DEPTH + NEAR)) ** 0.9;
        if (depthFade <= 0.01) continue;
        const scale = f / z;
        const size = Math.max(1, Math.min(3.2, 3 / z));

        for (let c = 0; c < cols; c++) {
          const x = (c / (cols - 1) - 0.5) * 2 * spanX;
          const y = height(x, worldZ, t);
          let sx = cx + x * scale;
          if (sx < -10 || sx > w + 10) continue;
          let sy = horizon + (camH - y) * scale * 0.55;

          // Interacción con el cursor (en espacio de pantalla)
          const dx = sx - mouse.x;
          const dy = sy - mouse.y;
          const d2 = dx * dx + dy * dy;
          const infl = d2 < sigma2 * 4 ? Math.exp(-d2 / sigma2) : 0;
          if (infl > 0.001) {
            sy -= infl * 26 * Math.min(1.5, 1.6 / z);
            sx += (dx / Math.sqrt(d2 + 1)) * infl * 6;
          }
          if (sy < -10 || sy > h + 10) continue;

          const mix = Math.min(1, Math.max(0, (y + 0.6) / 1.2) + infl * 0.6);
          const R = ar + (br - ar) * mix;
          const G = ag + (bg - ag) * mix;
          const B = ab + (bb - ab) * mix;
          const alpha = Math.min(1, depthFade * baseAlpha * (0.5 + mix * 0.5) + infl * 0.6);
          ctx.fillStyle = `rgba(${R | 0},${G | 0},${B | 0},${alpha.toFixed(3)})`;
          const s = size * (1 + infl * 1.4);
          ctx.fillRect(sx - s / 2, sy - s / 2, s, s);

          if (wanted.size && wanted.has(`${c}:${r}`)) tpos[`${c}:${r}`] = [sx, sy, z];
        }
      }

      // Detecciones simuladas: caja con esquinas + etiqueta mono
      if (!reduced) {
        if (now > nextSpawn && targets.length < 3) {
          spawnTarget(now);
          nextSpawn = now + 1400 + Math.random() * 2200;
        }
        const [sr, sg, sb] = colors.s;
        ctx.font = "500 10px ui-monospace, SFMono-Regular, monospace";
        for (let i = targets.length - 1; i >= 0; i--) {
          const tg = targets[i];
          const age = (now - tg.born) / tg.life;
          const p = tpos[`${tg.col}:${tg.row}`];
          if (age >= 1 || !p) {
            if (age >= 1) targets.splice(i, 1);
            continue;
          }
          const fade = age < 0.15 ? age / 0.15 : age > 0.8 ? (1 - age) / 0.2 : 1;
          const box = Math.max(14, 46 / p[2]);
          const grow = 1 + (1 - Math.min(1, age / 0.15)) * 0.6;
          const half = (box * grow) / 2;
          const x0 = p[0] - half;
          const y0 = p[1] - half;
          const len = half * 0.45;
          ctx.strokeStyle = `rgba(${sr},${sg},${sb},${(0.75 * fade).toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          // cuatro esquinas
          ctx.moveTo(x0, y0 + len); ctx.lineTo(x0, y0); ctx.lineTo(x0 + len, y0);
          ctx.moveTo(x0 + half * 2 - len, y0); ctx.lineTo(x0 + half * 2, y0); ctx.lineTo(x0 + half * 2, y0 + len);
          ctx.moveTo(x0, y0 + half * 2 - len); ctx.lineTo(x0, y0 + half * 2); ctx.lineTo(x0 + len, y0 + half * 2);
          ctx.moveTo(x0 + half * 2 - len, y0 + half * 2); ctx.lineTo(x0 + half * 2, y0 + half * 2); ctx.lineTo(x0 + half * 2, y0 + half * 2 - len);
          ctx.stroke();
          ctx.fillStyle = `rgba(${sr},${sg},${sb},${(0.85 * fade).toFixed(3)})`;
          ctx.fillText(`obj ${tg.score}`, x0, y0 - 6);
        }
      }

      if (running && !reduced) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reduced) start();
      else cancelAnimationFrame(raf);
    };

    const onResize = () => {
      resize();
      if (reduced) requestAnimationFrame(frame);
    };

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (reduced) requestAnimationFrame(frame);
    });
    themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }
    start();

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
