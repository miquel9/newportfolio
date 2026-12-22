import type { Metadata } from "next";
import { Backdrop } from "@/components/background/Backdrop";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { InlineScript, themeScript } from "@/components/providers/InlineScript";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · Miquel Navarrete",
};

export default function GlobalNotFound() {
  return (
    <html lang="es" data-theme="dark" className={fontVariables} suppressHydrationWarning>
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
