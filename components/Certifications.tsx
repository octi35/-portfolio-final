"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "@/lib/certifications";
import SectionHeading, { Accent } from "@/components/ui/SectionHeading";
import { localize, type Locale } from "@/lib/i18n";

const copy = {
  es: { eyebrow: "Formación", titleA: "Aprendizaje", titleB: "continuo" },
  en: { eyebrow: "Certifications", titleA: "Always", titleB: "learning" },
};

export default function Certifications({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <SectionHeading
          index="03"
          eyebrow={t.eyebrow}
          title={<>{t.titleA} <Accent>{t.titleB}</Accent></>}
          className="mb-12 sm:mb-16"
        />

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="surface spotlight group relative overflow-hidden rounded-2xl p-6 sm:p-7 backdrop-blur-sm"
            >
              {/* Top accent line */}
              <span className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-500 group-hover:scale-x-100" />

              {/* Big faded index */}
              <span className="pointer-events-none absolute -right-2 -top-4 font-serif italic text-8xl text-white/[0.04] select-none">
                {String(cert.id).padStart(2, "0")}
              </span>

              {/* Icon + year */}
              <div className="relative flex items-center justify-between mb-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors duration-300 group-hover:bg-white group-hover:text-black">
                  <Award className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-gray-300">
                  {cert.date}
                </span>
              </div>

              {/* Title + issuer */}
              <div className="relative mb-3">
                <h3 className="text-lg font-semibold text-white leading-snug">
                  {localize(cert.title, locale)}
                </h3>
                <p className="text-sm text-gray-500 mt-0.5">{localize(cert.issuer, locale)}</p>
              </div>

              {/* Description */}
              <p className="relative text-sm leading-relaxed text-gray-400 mb-5">
                {cert.description[locale]}
              </p>

              {/* Skills */}
              <div className="relative flex flex-wrap gap-2">
                {cert.skills.map((s) => localize(s, locale)).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
