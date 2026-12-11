import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { Backdrop } from "@/components/background/Backdrop";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { InlineScript, themeScript } from "@/components/providers/InlineScript";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "404 · Miquel Navarrete",
};

export default function GlobalNotFound() {
  return (
    <html lang="es" data-theme="dark" className={`${geist.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="min-h-dvh">
        <Backdrop />
        <NotFoundView />
      </body>
    </html>
  );
}
