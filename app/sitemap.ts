import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { homePath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    es: `${siteUrl}${homePath.es}`,
    en: `${siteUrl}${homePath.en}`,
  };

  return [
    { url: languages.es, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: languages.en, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
  ];
}
