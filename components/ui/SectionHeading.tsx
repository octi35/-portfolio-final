"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/** Palabra destacada del título, en serif itálica (misma tipografía que el hero). */
export function Accent({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-serif font-normal italic text-gray-300 text-[1.08em] leading-none">
      {children}
    </span>
  );
}

interface SectionHeadingProps {
  /** Número de sección ("01", "02"...), opcional. */
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  as?: "h2" | "h3";
  /** Contenido extra a la derecha (en escritorio), por ejemplo un enlace. */
  aside?: React.ReactNode;
  className?: string;
}

/** Encabezado de sección compartido: número + etiqueta, título grande y bajada opcional. */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  aside,
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const Title = as === "h2" ? motion.h2 : motion.h3;

  return (
    <div
      className={`flex flex-col gap-6 ${
        aside ? "sm:flex-row sm:items-end sm:justify-between" : ""
      } ${centered ? "items-center text-center" : ""} ${className}`}
    >
      <div className={`max-w-2xl ${centered ? "mx-auto" : ""}`}>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          viewport={{ once: true }}
          className={`mb-4 flex items-center gap-3 ${centered ? "justify-center" : ""}`}
        >
          {index && (
            <>
              <span className="font-mono text-[11px] tabular-nums text-gray-500">{index}</span>
              <span className="h-px w-8 bg-gradient-to-r from-white/40 to-white/5" />
            </>
          )}
          <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-gray-400">
            {eyebrow}
          </span>
        </motion.div>

        <Title
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease }}
          viewport={{ once: true }}
          className="text-[32px] sm:text-5xl lg:text-[56px] font-semibold text-white leading-[1.05] tracking-[-0.025em] text-balance"
        >
          {title}
        </Title>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            viewport={{ once: true }}
            className={`mt-5 text-[15px] sm:text-base leading-relaxed text-gray-400 ${
              centered ? "mx-auto max-w-xl" : "max-w-xl"
            }`}
          >
            {description}
          </motion.p>
        )}
      </div>

      {aside && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          viewport={{ once: true }}
          className="shrink-0"
        >
          {aside}
        </motion.div>
      )}
    </div>
  );
}
