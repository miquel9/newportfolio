import { ImageResponse } from "next/og";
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

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#05070b",
          backgroundImage: "radial-gradient(rgba(120,160,255,0.2) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          color: "#e8edf6",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#a3aec4" }}>Miquel Navarrete</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>
          {t.hero.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a3aec4", maxWidth: 900 }}>{t.hero.intro}</div>
      </div>
    ),
    size,
  );
}
