"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";

const copy = {
  es: {
    tagline: "Full Stack Developer · Córdoba, Argentina · Trabajo remoto",
    cv: "CV",
    cvPath: "/documents/CV_Octavio_Fakiani_v3.pdf",
    backToTop: "Volver arriba",
    rights: "Diseñado y desarrollado por Octavio Fakiani.",
  },
  en: {
    tagline: "Full Stack Developer · Córdoba, Argentina · Working remotely",
    cv: "Resume",
    cvPath: "/documents/CV_Octavio_Fakiani_v3_EN.pdf",
    backToTop: "Back to top",
    rights: "Designed and built by Octavio Fakiani.",
  },
};

const Footer = ({ locale }: { locale: Locale }) => {
  const t = copy[locale];
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "GitHub", href: "https://github.com/octi35" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/octavio-fakiani-6662b5274/" },
    { label: "Email", href: "mailto:octifaki@gmail.com" },
    { label: t.cv, href: t.cvPath },
  ];

  return (
    <footer className="relative mt-10 overflow-hidden border-t border-white/[0.06]">
      {/* Línea de luz superior */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-gray-500">{t.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm text-gray-400 transition-colors hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                </a>
              ))}
            </div>
          </div>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-400 transition-colors hover:border-white/25 hover:text-white lg:self-auto"
          >
            {t.backToTop}
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Firma tipográfica grande */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          aria-hidden
          className="text-silver mt-14 select-none whitespace-nowrap font-serif italic leading-[0.85] tracking-[-0.03em] text-[12.5vw] lg:text-[184px] pr-[0.08em] opacity-[0.9]"
        >
          Octavio Fakiani
        </motion.p>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-gray-600 sm:flex-row sm:justify-between">
          <p>© {currentYear} Octavio Fakiani</p>
          <p>{t.rights}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
