"use client";

import { motion, useReducedMotion } from "motion/react";

/** Titular con revelado por líneas (máscara) y cursor de terminal al final. */
export function HeroHeadline({ lines }: { lines: string[] }) {
  const reduce = useReducedMotion();
  return (
    <h1 className="text-balance text-[clamp(2.75rem,7.4vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={`block ${i === 1 ? "text-accent" : ""}`}
            initial={reduce ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.12 + i * 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {line}
            {i === lines.length - 1 ? (
              <span aria-hidden className="ml-[0.08em] inline-block h-[0.78em] w-[0.42em] translate-y-[0.06em] animate-blink bg-cyan" />
            ) : null}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
