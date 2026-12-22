"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

const W = 400;
const H = 300;
const TABLE = 252;
const SHOULDER: Point = { x: 118, y: 168 };
const UPPER = 118;
const FORE = 104;
const MIN_REACH = 60;
const REST: Point = { x: 268, y: 196 };

const round = (n: number) => Math.round(n * 10) / 10;

// Mismo límite que el sistema real: la punta nunca baja de la mesa
function limit(p: Point): Point {
  const dx = Math.max(p.x, SHOULDER.x + 20) - SHOULDER.x;
  const dy = Math.min(p.y, TABLE - 12) - SHOULDER.y;
  const d = Math.hypot(dx, dy);
  const k = Math.min(UPPER + FORE - 1, Math.max(MIN_REACH, d)) / d;
  return { x: SHOULDER.x + dx * k, y: SHOULDER.y + dy * k };
}

function solve(tip: Point) {
  const dx = tip.x - SHOULDER.x;
  const dy = SHOULDER.y - tip.y;
  const d = Math.hypot(dx, dy);
  const shoulder = Math.atan2(dy, dx) + Math.acos((UPPER ** 2 + d ** 2 - FORE ** 2) / (2 * UPPER * d));
  const elbow = Math.acos((UPPER ** 2 + FORE ** 2 - d ** 2) / (2 * UPPER * FORE));
  const deg = (r: number) => `${Math.round((r * 180) / Math.PI)}°`;
  return {
    elbow: { x: round(SHOULDER.x + UPPER * Math.cos(shoulder)), y: round(SHOULDER.y - UPPER * Math.sin(shoulder)) },
    tip: { x: round(tip.x), y: round(tip.y) },
    shoulderDeg: deg(shoulder),
    elbowDeg: deg(elbow),
  };
}

export function ArmDemo({ label, hint }: { label: string; hint: string }) {
  const [tip, setTip] = useState(REST);
  const pos = useRef(REST);
  const target = useRef(REST);
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const step = () => {
    const dx = target.current.x - pos.current.x;
    const dy = target.current.y - pos.current.y;
    const done = Math.hypot(dx, dy) < 0.3 || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pos.current = done ? target.current : limit({ x: pos.current.x + dx * 0.16, y: pos.current.y + dy * 0.16 });
    setTip(pos.current);
    raf.current = done ? 0 : requestAnimationFrame(step);
  };

  const follow = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    target.current = limit({ x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H });
    if (!raf.current) raf.current = requestAnimationFrame(step);
  };

  const arm = solve(tip);

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={label}
        onPointerMove={follow}
        onPointerDown={follow}
        className="aspect-[4/3] w-full touch-pan-y select-none bg-surface-2 [[data-theme=light]_&]:bg-bg-2"
      >
        <path d={`M0 ${TABLE}H${W}`} stroke="var(--fg-3)" strokeWidth="2" />
        <path d={`M${SHOULDER.x - 34} ${TABLE}h68l-14-22v-${TABLE - 22 - SHOULDER.y}h-40v${TABLE - 22 - SHOULDER.y}z`} fill="var(--fg-3)" />
        <g strokeLinecap="round" fill="none">
          <path d={`M${SHOULDER.x} ${SHOULDER.y}L${arm.elbow.x} ${arm.elbow.y}`} stroke="var(--fg-2)" strokeWidth="30" />
          <path d={`M${arm.elbow.x} ${arm.elbow.y}L${arm.tip.x} ${arm.tip.y}`} stroke="var(--fg)" strokeWidth="20" />
        </g>
        {/* Mismos colores que marca la cámara en la foto: hombro, codo y muñeca */}
        <circle cx={SHOULDER.x} cy={SHOULDER.y} r="8" fill="#f00" />
        <circle cx={arm.elbow.x} cy={arm.elbow.y} r="8" fill="#0f0" />
        <circle cx={arm.tip.x} cy={arm.tip.y} r="7" fill="#00f" />
        <g fill="var(--fg)" fontSize="17" fontWeight="600">
          <text x={SHOULDER.x - 30} y={SHOULDER.y + 6} textAnchor="end">{arm.shoulderDeg}</text>
          <text x={arm.elbow.x - 22} y={arm.elbow.y - 14} textAnchor="end">{arm.elbowDeg}</text>
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-fg-2">{hint}</figcaption>
    </figure>
  );
}
