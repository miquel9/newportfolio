import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { es: `${site.url}/`, en: `${site.url}/en`, "ca-ES-valencia": `${site.url}/va` };
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${site.url}/en`, changeFrequency: "monthly", priority: 0.8, alternates: { languages } },
    { url: `${site.url}/va`, changeFrequency: "monthly", priority: 0.8, alternates: { languages } },
  ];
}
