import Link from "next/link";
import { getDict, type Lang } from "@/lib/i18n";

export function NotFoundView({ lang = "es" }: { lang?: Lang }) {
  const t = getDict(lang).notFound;
  return (
    <main id="main" className="mx-auto flex min-h-[100svh] max-w-3xl flex-col justify-center px-5">
      <p className="font-mono text-fg-3">404</p>
      <h1 className="mt-4 text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1.1] tracking-[-0.04em]">{t.title}</h1>
      <p className="mt-4 text-lg text-fg-2">{t.text}</p>
      <Link href="/" className="mt-10 inline-flex h-11 w-fit items-center rounded-lg bg-accent px-5 font-medium text-accent-ink transition-colors hover:bg-accent-strong">
        {t.back}
      </Link>
    </main>
  );
}
