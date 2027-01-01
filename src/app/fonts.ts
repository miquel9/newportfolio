import { Archivo, JetBrains_Mono } from "next/font/google";

const sans = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

export const fontVariables = `${sans.variable} ${mono.variable}`;
