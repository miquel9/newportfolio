import { ImageResponse } from "next/og";
import { getDict, hasLang, langs } from "@/lib/i18n";

export const alt = "Miquel Navarrete · portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const t = getDict(hasLang(raw) ? raw : "es");
  const bracket = (pos: Record<string, number>, rot: number) => (
    <div
      style={{
        position: "absolute",
        width: 36,
        height: 36,
        borderTop: "3px solid #38d9f0",
        borderLeft: "3px solid #38d9f0",
        transform: `rotate(${rot}deg)`,
        ...pos,
      }}
    />
  );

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
          backgroundImage:
            "radial-gradient(circle at 70% 120%, rgba(75,132,255,0.45), transparent 55%), radial-gradient(rgba(120,160,255,0.22) 1.5px, transparent 1.5px)",
          backgroundSize: "100% 100%, 28px 28px",
          color: "#e8edf6",
          padding: 80,
          position: "relative",
        }}
      >
        {bracket({ top: 40, left: 40 }, 0)}
        {bracket({ top: 40, right: 40 }, 90)}
        {bracket({ bottom: 40, right: 40 }, 180)}
        {bracket({ bottom: 40, left: 40 }, 270)}

        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, color: "#a3aec4" }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#4b84ff",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            mn
          </div>
          Miquel Navarrete · {t.hero.role}
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>
          <span>{t.hero.lines[0]}</span>
          <span style={{ color: "#4b84ff" }}>{t.hero.lines[1]}</span>
          <span>{t.hero.lines[2]}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 25, color: "#a3aec4" }}>
          <span>{t.meta.ogTagline}</span>
          <span style={{ color: "#ffb224" }}>● {t.hero.status}</span>
        </div>
      </div>
    ),
    size,
  );
}
