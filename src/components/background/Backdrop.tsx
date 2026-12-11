import { PointField } from "./PointField";

/** Capas del fondo: color base, halo de luz, rejilla técnica y el terreno de puntos. */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20">
      <div className="absolute inset-0 bg-bg" />
      {/* Halo cobalto en el horizonte */}
      <div
        className="absolute inset-x-0 top-[22%] h-[60vh] opacity-70"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 40%, rgb(var(--glow) / 0.22), transparent 70%), radial-gradient(35% 40% at 78% 30%, color-mix(in oklab, var(--cyan) 18%, transparent), transparent 70%)",
        }}
      />
      {/* Rejilla fina que se desvanece hacia abajo */}
      <div
        className="bg-grid absolute inset-0 opacity-60"
        style={{ maskImage: "radial-gradient(90% 60% at 50% 0%, #000 30%, transparent 75%)" }}
      />
      <PointField />
      {/* Viñeta para mantener el contraste del texto */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 90% at 50% 50%, transparent 55%, var(--bg) 100%)" }}
      />
    </div>
  );
}
