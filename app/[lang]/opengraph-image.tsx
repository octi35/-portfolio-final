import { ImageResponse } from "next/og";
import { isLocale, type Locale } from "@/lib/i18n";

// Imagen de vista previa al compartir el link (LinkedIn, WhatsApp, X, Slack...).
export const alt = "Octavio Fakiani — Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tagline: Record<Locale, string> = {
  es: "Aplicaciones web, APIs REST e integraciones de IA para PyMEs",
  en: "Web apps, REST APIs and AI integrations for SMBs",
};

const badges: Record<Locale, string[]> = {
  es: ["React", "Node.js", "C# / .NET", "SQL Server", "PostgreSQL", "Remoto"],
  en: ["React", "Node.js", "C# / .NET", "SQL Server", "PostgreSQL", "Remote"],
};

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "es";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 85% 20%, #1f1f1f 0%, #0a0a0a 55%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#9ca3af",
          }}
        >
          octaviofakiani.vercel.app
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1 }}>
            Octavio Fakiani
          </div>
          <div style={{ display: "flex", fontSize: 52, color: "#d1d5db", marginTop: 18 }}>
            Full Stack Developer
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#9ca3af", marginTop: 28 }}>
            {tagline[locale]}
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {badges[locale].map((badge) => (
            <div
              key={badge}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.05)",
                fontSize: 24,
                color: "#e5e7eb",
              }}
            >
              {badge}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
