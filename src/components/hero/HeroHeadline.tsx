"use client";

import { motion, useReducedMotion } from "motion/react";

export function HeroHeadline({ lines }: { lines: string[] }) {
  const reduce = useReducedMotion();
  return (
    <h1 className="text-[clamp(2.75rem,7.4vw,5.4rem)] font-semibold leading-[1.1] tracking-[-0.045em]">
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
