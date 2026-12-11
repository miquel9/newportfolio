import { PointField } from "./PointField";

export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20">
      <div className="absolute inset-0 bg-bg" />
      <PointField />
      {/* Viñeta: el texto de los bordes nunca queda encima de puntos brillantes */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 50%, transparent 55%, var(--bg) 100%)" }} />
    </div>
  );
}
