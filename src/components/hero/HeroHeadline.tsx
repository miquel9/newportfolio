"use client";

import { motion, useReducedMotion } from "motion/react";

export function HeroHeadline({ lines }: { lines: string[] }) {
  const reduce = useReducedMotion();
  return (
    <h1 className="text-[clamp(2.9rem,7.8vw,6rem)] leading-[1.04] tracking-[-0.02em]">
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={reduce ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.05 + i * 0.06, duration: 0.3, ease: "easeOut" }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
