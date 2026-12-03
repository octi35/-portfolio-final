"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileText, ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import type { Locale } from "@/lib/i18n";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

const socialLinks = [
  { name: "GitHub",   icon: Github,   href: "https://github.com/octi35" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/octavio-fakiani-6662b5274/" },
  { name: "Email",    icon: Mail,     href: "mailto:octifaki@gmail.com" },
];

const copy = {
  es: {
    availability: "Disponible para nuevos proyectos · Remoto",
    greeting: "Hola, soy Octavio Fakiani",
    intro:
      "Full Stack Developer con más de 3 años construyendo aplicaciones web a medida, APIs REST e integraciones de IA con React, Node.js y C#/.NET sobre SQL Server y PostgreSQL. Experiencia remota con equipos de Estados Unidos e India.",
    stats: [
      { value: "3+", label: "años de experiencia" },
      { value: "10+", label: "proyectos en producción" },
      { value: "B2/C1", label: "inglés profesional" },
    ],
    viewWork: "Ver proyectos",
    downloadCv: "Descargar CV",
    cvPath: "/documents/CV_Octavio_Fakiani_v3.pdf",
    scroll: "Scroll",
  },
  en: {
    availability: "Available for new projects · Remote",
    greeting: "Hi, I'm Octavio Fakiani",
    intro:
      "Full Stack Developer with 3+ years building custom web applications, REST APIs and AI integrations with React, Node.js and C#/.NET on SQL Server and PostgreSQL. Remote experience with teams in the United States and India.",
    stats: [
      { value: "3+", label: "years of experience" },
      { value: "10+", label: "projects in production" },
      { value: "B2/C1", label: "professional English" },
    ],
    viewWork: "View projects",
    downloadCv: "Download CV",
    cvPath: "/documents/CV_Octavio_Fakiani_v3_EN.pdf",
    scroll: "Scroll",
  },
};

const ease = [0.16, 1, 0.3, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export default function Hero({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 sm:pt-28 lg:pt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl w-full mx-auto">
        <div className="grid lg:grid-cols-[1.3fr,1fr] gap-8 sm:gap-10 lg:gap-4 items-center">
          {/* Left Column - Text */}
          <div className="order-2 lg:order-1">
            {/* Disponibilidad */}
            <motion.div {...rise(0.15)} className="mb-6">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2.5 pr-3.5 text-xs font-medium text-gray-300 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {t.availability}
              </span>
            </motion.div>

            <motion.p
              {...rise(0.25)}
              className="text-gray-500 text-[11px] sm:text-xs font-medium tracking-[0.3em] uppercase mb-4"
            >
              {t.greeting}
            </motion.p>

            <motion.h1
              {...rise(0.32)}
              className="font-serif font-medium leading-[0.9] tracking-[-0.02em] text-[52px] sm:text-7xl md:text-[84px] lg:text-[92px]"
            >
              <span className="text-white">Full Stack</span>
              <br />
              <span className="text-silver italic font-normal pr-2">Developer</span>
            </motion.h1>

            <motion.p
              {...rise(0.42)}
              className="mt-6 text-gray-400 text-base sm:text-[17px] leading-relaxed max-w-[34rem]"
            >
              {t.intro}
            </motion.p>

            {/* CTAs */}
            <motion.div {...rise(0.5)} className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-white pl-5 pr-4 py-3 text-sm font-semibold text-black shadow-[0_10px_40px_-10px_rgba(255,255,255,0.35)] transition-all duration-300 hover:shadow-[0_14px_50px_-8px_rgba(255,255,255,0.5)] hover:-translate-y-0.5"
              >
                {t.viewWork}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>

              <a
                href={t.cvPath}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/35 hover:bg-white/[0.08] hover:-translate-y-0.5"
              >
                <FileText className="h-4 w-4" />
                {t.downloadCv}
              </a>

              <span className="hidden h-6 w-px bg-white/10 sm:block" />

              <div className="flex items-center gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:border-white/35 hover:text-white hover:-translate-y-0.5"
                    aria-label={social.name}
                  >
                    <social.icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Datos rápidos para quien escanea */}
            <motion.dl
              {...rise(0.6)}
              className="mt-10 grid max-w-lg grid-cols-3 border-t border-white/[0.08] pt-6"
            >
              {t.stats.map((stat, i) => (
                <div key={stat.label} className={i > 0 ? "border-l border-white/[0.08] pl-4 sm:pl-6" : ""}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl sm:text-[28px] font-semibold tracking-tight text-white">{stat.value}</dd>
                  <dd className="mt-1 text-xs sm:text-[13px] leading-snug text-gray-500">{stat.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right Column - 3D element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease }}
            className="relative order-1 lg:order-2 h-[220px] sm:h-[340px] lg:h-[480px] w-full"
          >
            {/* Halo detrás de la escena 3D */}
            <div className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.09),transparent)] blur-2xl" />
            <Scene3D />
          </motion.div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <motion.a
        href="#sobre-mi"
        aria-label={t.scroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gray-600 transition-colors hover:text-gray-300 lg:flex"
      >
        {t.scroll}
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 top-0 h-4 animate-[scrollcue_2s_ease-in-out_infinite] bg-gradient-to-b from-transparent to-white/70" />
        </span>
      </motion.a>
    </section>
  );
}
