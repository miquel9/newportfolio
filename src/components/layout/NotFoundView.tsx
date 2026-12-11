import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getDict, type Lang } from "@/lib/i18n";

export function NotFoundView({ lang = "es" }: { lang?: Lang }) {
  const t = getDict(lang).notFound;
  return (
    <main id="main" className="relative mx-auto flex min-h-[100svh] max-w-3xl flex-col justify-center px-5">
      <p className="font-mono text-sm text-fg-3">
        <span className="text-signal">ERR</span> · status <span className="text-fg">404</span> · signal_lost
      </p>
      <h1 className="mt-6 text-[clamp(5rem,22vw,12rem)] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--accent)]">
        404
      </h1>
      <p className="mt-6 text-3xl font-semibold tracking-tight">{t.title}</p>
      <p className="mt-2 text-lg text-fg-2">{t.text}</p>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 w-fit items-center gap-2 rounded-xl bg-accent px-5 font-medium text-accent-ink transition-colors hover:bg-accent-strong"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {t.back}
      </Link>
    </main>
  );
}
