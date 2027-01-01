import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { getDict, hasLang, langs } from "@/lib/i18n";

export const alt = "Miquel Navarrete, portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const t = getDict(hasLang(raw) ? raw : "es");
  const portrait = await readFile(join(process.cwd(), "public/img/retrato-puntos.png"), "base64");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "flex-end", justifyContent: "space-between", background: "#0c0c0d", color: "#f3f3f0", paddingLeft: 70 }}>
        <div style={{ display: "flex", flexDirection: "column", width: 560, paddingBottom: 70 }}>
          <div style={{ display: "flex", fontSize: 84, lineHeight: 1, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 30, lineHeight: 1.3, marginTop: 24 }}>{t.intro.lead}</div>
        </div>
        <img src={`data:image/png;base64,${portrait}`} width={570} height={564} alt="" />
      </div>
    ),
    size,
  );
}
