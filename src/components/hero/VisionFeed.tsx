"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { Dict } from "@/lib/i18n";

// Articulaciones medidas sobre la imagen original (605×455), en porcentaje.
const JOINTS = [
  { x: 13.1, y: 64.8 },
  { x: 14.5, y: 86.4 },
  { x: 33.1, y: 76.7 },
  { x: 59.3, y: 80.2 },
  { x: 75.2, y: 96.0 },
  { x: 82.5, y: 77.4 },
];

const HISTORY = 48;

export function VisionFeed({ t }: { t: Dict["feed"] }) {
  const reduce = useReducedMotion();
  const [angles, setAngles] = useState({ l: 73.1, r: 80.9 });
  const [series, setSeries] = useState<number[]>(() => Array.from({ length: HISTORY }, (_, i) => 73 + Math.sin(i / 4) * 2));
  const [frame, setFrame] = useState(0);
  const card = useRef<HTMLDivElement>(null);

  // Telemetría simulada a 10 Hz alrededor de los valores reales medidos
  useEffect(() => {
    if (reduce) return;
    let tick = 0;
    const id = window.setInterval(() => {
      tick++;
      const l = 73.1 + Math.sin(tick / 6) * 1.6 + (Math.random() - 0.5) * 0.5;
      const r = 80.9 + Math.cos(tick / 7) * 1.4 + (Math.random() - 0.5) * 0.5;
      setAngles({ l, r });
      setSeries((s) => [...s.slice(1), l]);
      setFrame((f) => f + 3);
    }, 100);
    return () => window.clearInterval(id);
  }, [reduce]);

  // Inclinación sutil siguiendo al cursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 140, damping: 18 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = card.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const min = 70;
  const max = 76;
  const path = series
    .map((v, i) => `${((i / (HISTORY - 1)) * 100).toFixed(2)},${(28 - ((v - min) / (max - min)) * 24).toFixed(2)}`)
    .join(" ");

  const fmt = (n: number) => n.toFixed(1);

  return (
    <div className="[perspective:1400px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div
        ref={card}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="panel relative overflow-hidden rounded-2xl"
      >
        {/* Barra superior */}
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 font-mono text-[11px] text-fg-3">
          <span className="flex items-center gap-2 text-fg-2">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#ff4d4f] opacity-60" />
              <span className="relative size-2 rounded-full bg-[#ff4d4f]" />
            </span>
            {t.live}
          </span>
          <span className="truncate">{t.label}</span>
          <span className="hidden tabular-nums sm:inline">f{String(frame).padStart(5, "0")}</span>
        </div>

        {/* Imagen + capas de visión */}
        <div className="relative aspect-[605/455] overflow-hidden bg-black">
          <Image
            src="/img/kinema-vivo.jpg"
            alt={t.alt}
            fill
            priority
            sizes="(min-width: 1024px) 480px, 92vw"
            className="object-cover opacity-90 saturate-[0.85]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgb(5_7_11/0.55))]" />
          {/* líneas de escaneo */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.12] mix-blend-overlay"
            style={{ backgroundImage: "repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 3px)" }}
          />
          <div aria-hidden className="absolute inset-x-0 top-0 h-[12%] animate-scan bg-gradient-to-b from-transparent via-[rgb(56_217_240/0.18)] to-transparent" />

          {/* caja de detección de la persona */}
          <motion.div
            aria-hidden
            className="brackets absolute"
            style={{ left: "6%", top: "40%", width: "84%", height: "60%", ["--c" as string]: "var(--signal)", ["--b" as string]: "18px" }}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="absolute -top-6 left-0 rounded-sm bg-signal px-1.5 py-0.5 font-mono text-[10px] font-semibold text-black">
              person 0.97
            </span>
          </motion.div>

          {/* articulaciones */}
          {JOINTS.map((j, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${j.x}%`, top: `${j.y}%` }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + i * 0.08, type: "spring", stiffness: 300, damping: 18 }}
            >
              <span className="block size-3.5 rounded-full border border-cyan shadow-[0_0_12px_var(--cyan)]" />
              <span className="absolute inset-0 animate-ping rounded-full border border-cyan opacity-50 [animation-duration:2.4s]" style={{ animationDelay: `${i * 0.3}s` }} />
            </motion.span>
          ))}

          <span className="absolute bottom-3 left-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-white/80">
            <span className="size-1.5 rounded-full bg-ok" />
            {t.tracking}
          </span>
          <span className="absolute bottom-3 right-3 font-mono text-[10px] text-white/60">YOLO-Pose · UR5</span>
        </div>

        {/* Lecturas */}
        <dl className="grid grid-cols-3 divide-x divide-line border-t border-line font-mono">
          <div className="px-4 py-3">
            <dt className="text-[10px] uppercase tracking-wider text-fg-3">{t.joints}</dt>
            <dd className="mt-1 text-lg tabular-nums text-fg">6/6</dd>
          </div>
          <div className="px-4 py-3">
            <dt className="text-[10px] uppercase tracking-wider text-fg-3">{t.elbowL}</dt>
            <dd className="mt-1 text-lg tabular-nums text-cyan">{fmt(angles.l)}°</dd>
          </div>
          <div className="px-4 py-3">
            <dt className="text-[10px] uppercase tracking-wider text-fg-3">{t.elbowR}</dt>
            <dd className="mt-1 text-lg tabular-nums text-cyan">{fmt(angles.r)}°</dd>
          </div>
        </dl>
        <div className="border-t border-line px-4 pb-3 pt-2">
          <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="h-10 w-full" aria-hidden>
            <line x1="0" x2="100" y1="15" y2="15" stroke="var(--line-strong)" strokeDasharray="1 2" vectorEffect="non-scaling-stroke" />
            <polyline points={path} fill="none" stroke="var(--accent)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
