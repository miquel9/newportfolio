import { site } from "@/content/site";
import type { Dict } from "@/lib/i18n";

// Fuera del render para que la página siga siendo estática.
const BUILD_YEAR = new Date().getFullYear();

export function Footer({ t }: { t: Dict["footer"] }) {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-line px-5 py-8 text-sm text-fg-3 sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {BUILD_YEAR} {site.fullName}
      </p>
      <nav className="-my-3 flex gap-5">
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="py-3 transition-colors hover:text-fg">
          GitHub
        </a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="py-3 transition-colors hover:text-fg">
          LinkedIn
        </a>
        <a href="#inicio" className="py-3 transition-colors hover:text-fg">
          {t.top}
        </a>
      </nav>
    </footer>
  );
}
