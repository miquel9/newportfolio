import Link from "next/link";
import { getDict, type Lang } from "@/lib/i18n";

export function NotFoundView({ lang = "es" }: { lang?: Lang }) {
  const t = getDict(lang).notFound;
  return (
    <main id="main" className="mx-auto flex min-h-[100svh] max-w-3xl flex-col justify-center px-5">
      <p className="text-fg-3">404</p>
      <h1 className="mt-4 text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.1]">{t.title}</h1>
      <p className="mt-4 text-lg text-fg-2">{t.text}</p>
      <Link href="/" className="btn mt-10 w-fit">
        {t.back}
      </Link>
    </main>
  );
}
