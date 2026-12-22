import { Barlow, Barlow_Semi_Condensed } from "next/font/google";

const text = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const display = Barlow_Semi_Condensed({ variable: "--font-barlow-semi", subsets: ["latin"], weight: ["600"], display: "swap" });

export const fontVariables = `${text.variable} ${display.variable}`;
