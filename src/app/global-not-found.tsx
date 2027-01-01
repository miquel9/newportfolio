import type { Metadata } from "next";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · Miquel Navarrete",
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={fontVariables}>
      <body>
        <NotFoundView />
      </body>
    </html>
  );
}
