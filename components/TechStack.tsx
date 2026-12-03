"use client";

import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiNodedotjs,
  SiMysql,
  SiPostgresql,
  SiDotnet,
  SiPython
} from "react-icons/si";
import { Workflow, BarChart3, Webhook, Database } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import SectionHeading, { Accent } from "@/components/ui/SectionHeading";

const copy = {
  es: {
    eyebrow: "Stack",
    titleA: "Herramientas con las que",
    titleB: "construyo",
    restApis: "APIs REST",
  },
  en: {
    eyebrow: "Stack",
    titleA: "Tools I",
    titleB: "build with",
    restApis: "REST APIs",
  },
};

const TechStack = ({ locale }: { locale: Locale }) => {
  const t = copy[locale];
  const technologies = [
    { name: "React", icon: SiReact },
    { name: "TypeScript", icon: SiTypescript },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "C# / .NET", icon: SiDotnet },
    { name: "SQL Server", icon: Database },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "MySQL", icon: SiMysql },
    { name: t.restApis, icon: Webhook },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "Python", icon: SiPython },
    { name: "Power BI", icon: BarChart3 },
    { name: "n8n", icon: Workflow },
  ];

  // Dos copias: la animación recorre el 50% y vuelve al inicio sin salto.
  const loop = [...technologies, ...technologies];

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow={t.eyebrow}
          title={
            <>
              {t.titleA} <Accent>{t.titleB}</Accent>
            </>
          }
          className="mb-10 sm:mb-14"
        />
      </div>

      <div className="mask-fade-x relative overflow-hidden">
        <div className="animate-marquee flex w-max gap-3 sm:gap-4 hover:[animation-play-state:paused]">
          {loop.map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              aria-hidden={index >= technologies.length}
              className="surface group flex shrink-0 items-center gap-3 rounded-full px-5 py-3 transition-colors duration-300 hover:border-white/25"
            >
              <tech.icon className="h-5 w-5 text-gray-400 transition-colors duration-300 group-hover:text-white" />
              <span className="whitespace-nowrap text-sm font-medium text-gray-300 transition-colors group-hover:text-white">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
