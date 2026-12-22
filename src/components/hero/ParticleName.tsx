"use client";

import { useEffect, useRef, useState } from "react";
import { useUI } from "@/components/providers/UIProvider";
import type { ProjectId } from "@/content/site";

export type ShapeKey = "name" | "kinema" | "medidor" | "arcade" | "software" | "noticias";
export type MorphItem = { shape: ShapeKey; title: string; kind: string; target: ProjectId | `#${string}` };

const HOLD_MS = 4200;
const MORPH_MS = 1400;

// Las formas se dibujan en un lienzo de 500×300 y luego se escalan al tamaño real.
const DW = 500;
const DH = 300;
const CX = DW / 2;

type Ctx = CanvasRenderingContext2D;
const line = (x: Ctx, pts: [number, number][], w: number) => {
  x.lineWidth = w;
  x.beginPath();
  x.moveTo(...pts[0]);
  for (const p of pts.slice(1)) x.lineTo(...p);
  x.stroke();
};
const dot = (x: Ctx, cx: number, cy: number, r: number) => {
  x.beginPath();
  x.arc(cx, cy, r, 0, Math.PI * 2);
  x.fill();
};

const draw: Record<ShapeKey, (x: Ctx, font: string) => void> = {
  name: (x, font) => {
    x.font = `600 120px ${font}`;
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("Miquel", CX, DH / 2 - 56);
    x.fillText("Navarrete", CX, DH / 2 + 56);
  },
  kinema: (x) => {
    const bx = CX - 40;
    const by = 270;
    x.fillRect(bx - 60, by, 120, 16);
    x.fillRect(bx - 22, by - 60, 44, 62);
    const sh: [number, number] = [bx, by - 70];
    const el: [number, number] = [bx + 70, by - 185];
    const wr: [number, number] = [bx + 175, by - 140];
    const tl: [number, number] = [bx + 200, by - 95];
    line(x, [sh, el], 30);
    line(x, [el, wr], 24);
    line(x, [wr, tl], 16);
    dot(x, ...sh, 26);
    dot(x, ...el, 22);
    dot(x, ...wr, 17);
    line(x, [[tl[0] - 10, tl[1] + 4], [tl[0] - 14, tl[1] + 26]], 7);
    line(x, [[tl[0] + 10, tl[1] - 4], [tl[0] + 18, tl[1] + 16]], 7);
  },
  medidor: (x) => {
    x.lineWidth = 7;
    x.beginPath();
    x.roundRect(CX - 170, 40, 120, 225, 18);
    x.stroke();
    dot(x, CX - 110, 250, 6);
    const [bx, by, w, h, dz] = [CX + 40, 120, 105, 70, 38];
    x.lineWidth = 6;
    x.strokeRect(bx, by, w, h);
    line(x, [[bx, by], [bx + dz, by - dz], [bx + w + dz, by - dz], [bx + w, by]], 6);
    line(x, [[bx + w + dz, by - dz], [bx + w + dz, by + h - dz], [bx + w, by + h]], 6);
    line(x, [[bx, by + h + 22], [bx + w, by + h + 22]], 4);
    line(x, [[bx, by + h + 12], [bx, by + h + 32]], 4);
    line(x, [[bx + w, by + h + 12], [bx + w, by + h + 32]], 4);
    x.setLineDash([8, 8]);
    line(x, [[CX - 50, 150], [bx - 6, 150]], 3);
    x.setLineDash([]);
  },
  arcade: (x) => {
    x.lineWidth = 7;
    x.beginPath();
    x.roundRect(CX - 230, 95, 460, 170, 26);
    x.stroke();
    x.beginPath();
    x.ellipse(CX - 120, 210, 46, 16, 0, 0, Math.PI * 2);
    x.fill();
    line(x, [[CX - 120, 208], [CX - 105, 120]], 13);
    dot(x, CX - 104, 108, 28);
    for (const [a, b] of [[0, 0], [62, -18], [124, -18], [0, 58], [62, 40], [124, 40]]) {
      x.lineWidth = 6;
      x.beginPath();
      x.arc(CX + 20 + a, 165 + b, 21, 0, Math.PI * 2);
      x.stroke();
      dot(x, CX + 20 + a, 165 + b, 11);
    }
  },
  software: (x) => {
    const [x0, y0, w, h] = [CX - 220, 30, 440, 245];
    x.lineWidth = 7;
    x.beginPath();
    x.roundRect(x0, y0, w, h, 16);
    x.stroke();
    line(x, [[x0, y0 + 38], [x0 + w, y0 + 38]], 6);
    for (let i = 0; i < 3; i++) dot(x, x0 + 26 + i * 24, y0 + 19, 7);
    line(x, [[x0 + 120, y0 + 38], [x0 + 120, y0 + h]], 5);
    for (let i = 0; i < 5; i++) x.fillRect(x0 + 22, y0 + 62 + i * 34, i === 1 ? 78 : 62, 12);
    x.font = "600 74px ui-monospace, monospace";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("</>", x0 + 280, y0 + 120);
    x.fillRect(x0 + 160, y0 + 185, 240, 11);
    x.fillRect(x0 + 160, y0 + 211, 150, 11);
  },
  noticias: (x) => {
    const y = 150;
    const nw = 74;
    const nodes: [number, number][] = [[CX - 235, y], [CX - 65, y], [CX + 105, y - 70], [CX + 105, y + 70]];
    x.lineWidth = 6;
    nodes.forEach(([a, b], i) => {
      x.beginPath();
      // El nodo disparador de n8n tiene el lado izquierdo redondo
      x.roundRect(a, b - nw / 2, nw, nw, i === 0 ? [nw / 2, 14, 14, nw / 2] : 14);
      x.stroke();
    });
    const [tx, ty] = nodes[0];
    x.beginPath();
    for (const [i, [a, b]] of [[22, -26], [-6, 4], [8, 4], [-4, 28], [24, -4], [10, -4], [18, -26]].entries()) {
      const p: [number, number] = [tx + nw / 2 - 6 + a * 0.9, ty + b * 0.9];
      if (i) x.lineTo(...p);
      else x.moveTo(...p);
    }
    x.closePath();
    x.fill();
    const [sx, sy] = nodes[1];
    x.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const r = i % 2 ? 8 : 26;
      x.lineTo(sx + nw / 2 + Math.cos(a) * r, sy + Math.sin(a) * r);
    }
    x.closePath();
    x.fill();
    const [px, py] = nodes[2];
    x.beginPath();
    x.moveTo(px + 18, py + 2);
    x.lineTo(px + 58, py - 16);
    x.lineTo(px + 46, py + 20);
    x.closePath();
    x.fill();
    const [lx, ly] = nodes[3];
    for (const d of [-14, 0, 14]) x.fillRect(lx + 18, ly + d - 3, 38, 6);
    const connect = (a: [number, number], b: [number, number]) => {
      const p: [number, number] = [a[0] + nw, a[1]];
      x.lineWidth = 5;
      x.beginPath();
      x.moveTo(...p);
      x.bezierCurveTo(p[0] + 50, p[1], b[0] - 50, b[1], b[0], b[1]);
      x.stroke();
      dot(x, ...p, 8);
      dot(x, ...b, 8);
    };
    connect(nodes[0], nodes[1]);
    connect(nodes[1], nodes[2]);
    connect(nodes[1], nodes[3]);
  },
};

export function ParticleName({ items, label }: { items: MorphItem[]; label: string }) {
  const { theme, openProject } = useUI();
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const themeRef = useRef(theme);
  const applyTheme = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    applyTheme.current?.();
  }, [theme]);

  useEffect(() => {
    const el = canvas.current;
    const box = wrap.current;
    if (!el || !box) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      await document.fonts.ready;
      if (disposed) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const font = getComputedStyle(el).fontFamily;
      const renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
      camera.position.z = 6;

      let W = 0;
      let H = 0;
      let N = 0;
      let viewW = 0;
      let shapes: Float32Array[] = [];
      let pos = new Float32Array(0);
      let from = new Float32Array(0);
      let off = new Float32Array(0);
      let vel = new Float32Array(0);
      const geometry = new THREE.BufferGeometry();
      const material = new THREE.PointsMaterial({ transparent: true, depthWrite: false, vertexColors: true });
      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const sample = (key: ShapeKey) => {
        const o = document.createElement("canvas");
        o.width = W;
        o.height = H;
        const x = o.getContext("2d", { willReadFrequently: true })!;
        const s = Math.min(W / DW, H / DH);
        x.setTransform(s, 0, 0, s, (W - DW * s) / 2, (H - DH * s) / 2);
        x.fillStyle = x.strokeStyle = "#fff";
        x.lineCap = x.lineJoin = "round";
        draw[key](x, font);
        const data = x.getImageData(0, 0, W, H).data;
        const hits: number[] = [];
        for (let y = 0; y < H; y += 2) for (let i = 0; i < W; i += 2) if (data[(y * W + i) * 4 + 3] > 120) hits.push(i, y);
        const out = new Float32Array(N * 3);
        const depth = key === "name" ? 0.25 : 0.35;
        for (let n = 0; n < N; n++) {
          const h = Math.floor((Math.random() * hits.length) / 2) * 2;
          out[n * 3] = ((hits[h] - W / 2 + Math.random() * 2) / W) * viewW;
          out[n * 3 + 1] = (-(hits[h + 1] - H / 2 + Math.random() * 2) / W) * viewW;
          out[n * 3 + 2] = (Math.random() - 0.5) * depth;
        }
        return out;
      };

      const colors = () => {
        const css = getComputedStyle(document.documentElement);
        const accent = new THREE.Color(css.getPropertyValue("--accent").trim());
        const cyan = new THREE.Color(css.getPropertyValue("--cyan").trim());
        const light = themeRef.current === "light";
        const col = new Float32Array(N * 3);
        const c = new THREE.Color();
        for (let i = 0; i < N; i++) {
          const k = Math.random();
          if (k > 0.93) c.copy(cyan);
          else c.copy(accent).offsetHSL(0, 0, light ? -k * 0.15 : k * 0.18);
          c.toArray(col, i * 3);
        }
        geometry.setAttribute("color", new THREE.BufferAttribute(col, 3));
        // Sobre fondo oscuro los puntos se suman y brillan; sobre claro eso los borraría
        material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
        material.opacity = light ? 0.85 : 0.95;
        material.needsUpdate = true;
      };
      applyTheme.current = () => {
        colors();
        renderer.render(scene, camera);
      };

      const layout = () => {
        W = Math.round(box.clientWidth);
        H = Math.round(box.clientHeight);
        if (!W || !H) return;
        renderer.setSize(W, H, false);
        camera.aspect = W / H;
        camera.updateProjectionMatrix();
        viewW = 2 * Math.tan((20 * Math.PI) / 180) * camera.position.z * camera.aspect;
        const nextN = W < 480 ? 4500 : 6000;
        if (nextN !== N) {
          N = nextN;
          pos = new Float32Array(N * 3).map(() => (Math.random() - 0.5) * 6);
          from = pos.slice();
          off = new Float32Array(N * 3);
          vel = new Float32Array(N * 3);
          geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
          colors();
        }
        material.size = (viewW / W) * 2.4;
        shapes = items.map((it) => sample(it.shape));
      };
      layout();

      const mouse = { x: 0, y: 0, in: false };
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        mouse.x = ((e.clientX - r.left) / r.width - 0.5) * viewW;
        mouse.y = -((e.clientY - r.top) / r.height - 0.5) * viewW * (H / W);
        mouse.in = true;
      };
      const onLeave = () => (mouse.in = false);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);

      let target = 0;
      let start = performance.now();
      let lastSwitch = start;
      const go = (i: number, t: number) => {
        from.set(pos);
        target = i;
        start = t;
        lastSwitch = t;
        indexRef.current = i;
        setIndex(i);
      };

      const step = (t: number) => {
        if (!reduce && t - lastSwitch > HOLD_MS + MORPH_MS) go((target + 1) % items.length, t);
        const e = reduce ? 1 : Math.min(1, (t - start) / MORPH_MS);
        const k = 1 - Math.pow(1 - e, 3);
        const T = shapes[target];
        for (let i = 0; i < N; i++) {
          const n = i * 3;
          // Cada partícula sale con un pequeño retraso para que la forma no cambie de golpe
          const delay = ((i % 97) / 97) * 0.25;
          const kk = Math.max(0, Math.min(1, (k - delay) / (1 - delay)));
          const bx = from[n] + (T[n] - from[n]) * kk;
          const by = from[n + 1] + (T[n + 1] - from[n + 1]) * kk;
          const bz = from[n + 2] + (T[n + 2] - from[n + 2]) * kk;
          if (mouse.in && !reduce) {
            const dx = bx + off[n] - mouse.x;
            const dy = by + off[n + 1] - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 0.25) {
              const f = ((0.25 - d2) * 0.06) / Math.sqrt(d2 + 0.001);
              vel[n] += dx * f;
              vel[n + 1] += dy * f;
            }
          }
          for (let a = 0; a < 3; a++) {
            vel[n + a] += -off[n + a] * 0.04;
            vel[n + a] *= 0.86;
            off[n + a] += vel[n + a];
          }
          const w = reduce ? 0 : Math.sin(t * 0.0015 + i) * 0.004;
          pos[n] = bx + off[n] + w;
          pos[n + 1] = by + off[n + 1] + w;
          pos[n + 2] = bz + off[n + 2];
        }
        geometry.attributes.position.needsUpdate = true;
        if (!reduce) {
          points.rotation.y = Math.sin(t * 0.0004) * 0.18 + (mouse.in ? mouse.x * 0.03 : 0);
          points.rotation.x = Math.sin(t * 0.0003) * 0.06;
        }
        renderer.render(scene, camera);
      };

      // Solo se anima mientras se ve: fuera de pantalla o con la pestaña oculta no gasta nada
      let visible = true;
      let raf = 0;
      const loop = (t: number) => {
        step(t);
        raf = !reduce && visible && !document.hidden ? requestAnimationFrame(loop) : 0;
      };
      const resume = () => {
        if (!raf && !reduce && visible && !document.hidden) {
          const now = performance.now();
          lastSwitch = now;
          start = Math.min(start, now - MORPH_MS);
          raf = requestAnimationFrame(loop);
        }
      };
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        resume();
      });
      io.observe(el);
      document.addEventListener("visibilitychange", resume);

      let resizeTimer = 0;
      const ro = new ResizeObserver(() => {
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          layout();
          from.set(pos);
          start = performance.now();
          if (reduce) step(start);
          resume();
        }, 150);
      });
      ro.observe(box);

      go(0, performance.now());
      raf = requestAnimationFrame(loop);

      cleanup = () => {
        cancelAnimationFrame(raf);
        clearTimeout(resizeTimer);
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", resume);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        applyTheme.current = null;
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [items]);

  const open = () => {
    const { target } = items[indexRef.current];
    if (target.startsWith("#")) document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    else openProject(target as ProjectId);
  };
  const item = items[index];

  return (
    <figure aria-label={label}>
      <div ref={wrap} className="relative aspect-[16/10] w-full lg:aspect-[4/3]">
        <canvas ref={canvas} aria-hidden onClick={open} className="absolute inset-0 size-full cursor-pointer font-display" />
      </div>
      <figcaption>
        <button
          type="button"
          onClick={open}
          className="group -mx-2 flex min-h-11 w-[calc(100%+1rem)] flex-col items-start rounded-md px-2 py-1.5 text-left"
        >
          <span className="font-medium text-fg group-hover:text-accent">{item.title}</span>
          <span className="text-sm text-fg-2">{item.kind}</span>
        </button>
      </figcaption>
    </figure>
  );
}
