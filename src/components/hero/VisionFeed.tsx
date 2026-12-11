"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { Dict } from "@/lib/i18n";

// Posición de cada articulación en la foto original (605×455), en porcentaje.
const JOINTS = [
  { x: 13.1, y: 64.8 },
  { x: 14.5, y: 86.4 },
  { x: 33.1, y: 76.7 },
  { x: 59.3, y: 80.2 },
  { x: 75.2, y: 96.0 },
  { x: 82.5, y: 77.4 },
];

export function VisionFeed({ t, locale }: { t: Dict["feed"]; locale: string }) {
  const reduce = useReducedMotion();
  const deg = (n: number) => `${n.toLocaleString(locale, { minimumFractionDigits: 1 })}°`;

  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative aspect-[605/455] overflow-hidden rounded-[10px] border border-line bg-black">
        <Image src="/img/kinema-vivo.jpg" alt={t.alt} fill priority sizes="(min-width: 1024px) 460px, 92vw" className="object-cover" />
        {JOINTS.map((j, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan"
            style={{ left: `${j.x}%`, top: `${j.y}%` }}
            initial={reduce ? false : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 + i * 0.07, type: "spring", stiffness: 300, damping: 18 }}
          />
        ))}
      </div>
      <figcaption className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
        <p className="max-w-[46ch] text-sm leading-relaxed text-fg-2">{t.caption}</p>
        <dl className="flex gap-6 text-sm sm:flex-col sm:gap-2 sm:text-right">
          <div>
            <dt className="text-fg-3">{t.elbowL}</dt>
            <dd className="font-mono text-base text-fg">{deg(73.1)}</dd>
          </div>
          <div>
            <dt className="text-fg-3">{t.elbowR}</dt>
            <dd className="font-mono text-base text-fg">{deg(80.9)}</dd>
          </div>
        </dl>
      </figcaption>
    </motion.figure>
  );
}
