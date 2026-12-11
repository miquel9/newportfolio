import type { ReactNode } from "react";

// Tooltip para botones de solo icono: aparece al pasar el ratón o al llegar con el teclado.
// El botón sigue necesitando su propio aria-label; esto es solo la ayuda visual.
export function Tip({ label, children, align = "center" }: { label: string; children: ReactNode; align?: "center" | "end" }) {
  return (
    <span className="group/tip relative inline-flex">
      {children}
      <span
        aria-hidden
        className={`pointer-events-none absolute top-full z-10 mt-1.5 whitespace-nowrap rounded-md border border-line-strong bg-surface-solid px-2 py-1 text-xs text-fg opacity-0 transition-opacity duration-150 group-hover/tip:opacity-100 group-has-[:focus-visible]/tip:opacity-100 ${
          align === "end" ? "right-0" : "left-1/2 -translate-x-1/2"
        }`}
      >
        {label}
      </span>
    </span>
  );
}
