import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import type { Dict } from "@/lib/i18n";

// Año calculado al construir (fuera del render para que la página siga siendo estática)
const BUILD_YEAR = new Date().getFullYear();

export function Footer({ t }: { t: Dict["footer"] }) {
  return (
    <footer className="relative mx-auto max-w-6xl px-5 pb-10 pt-8">
      <div className="overflow-hidden">
        <p
          aria-hidden
          className="select-none whitespace-nowrap text-center text-[clamp(2.25rem,10vw,7.5rem)] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_var(--line-strong)]"
        >
          miquel navarrete
        </p>
      </div>
      <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 font-mono text-xs text-fg-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {BUILD_YEAR} {site.fullName} · {t.rights}
        </p>
        <p className="flex items-center gap-4">
          <span>{t.built}</span>
          <a href="#inicio" className="inline-flex items-center gap-1.5 text-fg-2 transition-colors hover:text-fg">
            {t.top}
            <ArrowUp className="size-3.5" aria-hidden />
          </a>
        </p>
      </div>
    </footer>
  );
}
