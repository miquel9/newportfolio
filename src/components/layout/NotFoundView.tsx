import Link from "next/link";
import { getDict, type Lang } from "@/lib/i18n";

export function NotFoundView({ lang = "es" }: { lang?: Lang }) {
  const t = getDict(lang).notFound;
  return (
    <main id="main" className="lost">
      <h1>{t.title}</h1>
      <p>{t.text}</p>
      <Link href="/" className="pill">{t.back}</Link>
    </main>
  );
}
