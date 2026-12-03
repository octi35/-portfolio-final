"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, ExternalLink, MessageCircle } from "lucide-react";
import { FaApple, FaGithub } from "react-icons/fa";
import { projects, type Project } from "@/lib/projects";
import { localize, type Locale } from "@/lib/i18n";
import CaseStudies, { RichText } from "@/components/CaseStudies";
import SectionHeading, { Accent } from "@/components/ui/SectionHeading";

const copy = {
  es: {
    eyebrow: "Trabajo seleccionado",
    titleTop: "Proyectos",
    titleAccent: "destacados",
    intro:
      "Productos en producción para clientes reales de Argentina y Estados Unidos: apps móviles, SaaS con IA y sistemas de gestión. Tocá cualquiera para ver el detalle.",
    viewAll: "Ver todo en GitHub",
    aboutTitle: "Sobre mi experiencia",
    aboutIntro:
      "Me especializo en llevar sistemas de gestión y plataformas web desde la idea hasta producción, con foco en un problema puntual: **modernizar procesos que las PyMEs todavía manejan a mano o con sistemas viejos** —desde reemplazar un sistema legacy de liquidación de sueldos hasta automatizar tareas repetitivas con IA. Trabajé con estudios contables, comercios, plataformas de eventos y reclutamiento, siempre encargándome del **ciclo completo: frontend, backend, base de datos y despliegue**.",
    aboutStack:
      "Stack principal: React, Node.js, .NET y SQL Server, con automatizaciones en n8n e integraciones de IA cuando el proyecto lo pide, trabajando con el modelo que mejor se adapte a cada caso en lugar de atarme a un proveedor. Priorizo soluciones que el cliente pueda mantener y entender, no solo que funcionen el día de la entrega.",
    stats: [
      { value: "10+", label: "Proyectos desarrollados" },
      { value: "5+", label: "Clientes en distintos rubros" },
      { value: "+3 años", label: "Experiencia en desarrollo" },
      { value: "Legacy → Cloud", label: "De sistemas viejos a producción moderna" },
    ],
    close: "Cerrar",
    deployed: "En producción",
    inDevelopment: "En desarrollo",
    techUsed: "Tecnologías usadas",
    openProject: "Ingresar al proyecto",
    comingSoon: "Próximamente disponible",
    viewDetails: "Ver detalle",
  },
  en: {
    eyebrow: "Selected work",
    titleTop: "Featured",
    titleAccent: "projects",
    intro:
      "Products in production for real clients in Argentina and the United States: mobile apps, AI-powered SaaS and management systems. Tap any of them to see the details.",
    viewAll: "See everything on GitHub",
    aboutTitle: "About my experience",
    aboutIntro:
      "I specialize in taking management systems and web platforms from idea to production, with a focus on one specific problem: **modernizing processes that SMBs still handle by hand or with outdated systems** — from replacing a legacy payroll system to automating repetitive tasks with AI. I've worked with accounting firms, retailers, and event and recruiting platforms, always owning the **full cycle: frontend, backend, database and deployment**.",
    aboutStack:
      "Main stack: React, Node.js, .NET and SQL Server, with n8n automations and AI integrations when the project calls for them, using whichever model best fits each case instead of tying myself to a single provider. I prioritize solutions the client can maintain and understand, not just ones that work on delivery day.",
    stats: [
      { value: "10+", label: "Projects built" },
      { value: "5+", label: "Clients across industries" },
      { value: "3+ years", label: "Development experience" },
      { value: "Legacy → Cloud", label: "From legacy systems to modern production" },
    ],
    close: "Close",
    deployed: "Live",
    inDevelopment: "In development",
    techUsed: "Tech stack",
    openProject: "Open project",
    comingSoon: "Coming soon",
    viewDetails: "View details",
  },
};

const ease = [0.16, 1, 0.3, 1] as const;

function techList(project: Project, locale: Locale) {
  return localize(project.tech, locale)
    .split(",")
    .map((tech) => tech.trim())
    .filter(Boolean);
}

/** Ícono para cada enlace secundario según a dónde lleva. */
function linkIcon(href: string) {
  if (href.includes("apps.apple.com")) return FaApple;
  if (href.includes("github.com")) return FaGithub;
  return ExternalLink;
}

function StatusBadge({ project, t }: { project: Project; t: (typeof copy)["es"] }) {
  const live = project.status === "Deployed";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-gray-200 backdrop-blur-md">
      <span className="relative flex h-1.5 w-1.5">
        {live && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
        )}
        <span
          className={`relative inline-flex h-1.5 w-1.5 rounded-full ${live ? "bg-emerald-400" : "bg-amber-400"}`}
        />
      </span>
      {live ? t.deployed : t.inDevelopment}
    </span>
  );
}

export default function Projects({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [selected, setSelected] = useState<Project | null>(null);

  // Bloquear el scroll del body mientras el modal está abierto
  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  // Cerrar con la tecla Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <SectionHeading
          index="05"
          eyebrow={t.eyebrow}
          title={<>{t.titleTop} <Accent>{t.titleAccent}</Accent></>}
          description={t.intro}
          className="mb-12 sm:mb-16"
          aside={
            <a
              href="https://github.com/octi35?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-300 hover:text-white hover:border-white/25 hover:bg-white/[0.06] transition-colors"
            >
              <FaGithub className="w-4 h-4" />
              {t.viewAll}
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          }
        />

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-8 sm:gap-y-14">
          {projects.map((project, index) => {
            const techs = techList(project, locale);
            return (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => setSelected(project)}
                aria-label={`${t.viewDetails}: ${project.title[locale]}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                // Demora solo por columna: cada fila entra al llegar a ella, sin huecos vacíos.
                transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease }}
                viewport={{ once: true, amount: 0.2 }}
                className="group block cursor-pointer text-left w-full rounded-[22px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
              >
                {/* Imagen con marco */}
                <div className="relative rounded-[22px] p-[1px] bg-gradient-to-b from-white/[0.14] via-white/[0.05] to-white/[0.02] transition-all duration-500 group-hover:from-white/30 group-hover:to-white/[0.06] group-hover:shadow-[0_30px_80px_-30px_rgba(255,255,255,0.18)]">
                  <div className="relative overflow-hidden rounded-[21px] bg-[#111] aspect-[19/10]">
                    <Image
                      src={project.image}
                      alt={project.title[locale]}
                      fill
                      sizes="(min-width: 1152px) 560px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                      }}
                    />

                    {/* Viñeta para que las etiquetas se lean sobre cualquier captura */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/50 opacity-80 transition-opacity duration-500 group-hover:opacity-60" />

                    <div className="absolute left-3 top-3 sm:left-4 sm:top-4">
                      <span className="inline-flex items-center rounded-full border border-white/10 bg-black/55 px-2.5 py-1 text-[11px] font-medium tracking-wide text-gray-100 backdrop-blur-md">
                        {project.category[locale]}
                      </span>
                    </div>
                    <div className="absolute right-3 top-3 sm:right-4 sm:top-4">
                      <StatusBadge project={project} t={t} />
                    </div>

                    {/* Botón flotante que aparece al pasar el mouse */}
                    <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-all duration-500 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="flex items-start gap-4 px-1 pt-5">
                  <span className="mt-1 font-mono text-xs text-gray-600 tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-white font-semibold text-lg sm:text-xl leading-snug tracking-tight">
                      {project.title[locale].split("–")[0].trim()}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">{project.subtitle[locale]}</p>
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {techs.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[11px] text-gray-400"
                        >
                          {tech}
                        </span>
                      ))}
                      {techs.length > 4 && (
                        <span className="px-1 py-0.5 text-[11px] text-gray-600">+{techs.length - 4}</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Case studies — el detrás de escena de los proyectos destacados */}
        <CaseStudies locale={locale} />

        {/* Resumen profesional para reclutadores */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          viewport={{ once: true }}
          className="surface spotlight relative mt-16 sm:mt-20 overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12"
        >
          <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight">
            {t.aboutTitle}
          </h3>

          <p className="text-gray-400 text-[15px] sm:text-base leading-relaxed mt-5 max-w-3xl">
            <RichText text={t.aboutIntro} />
          </p>

          <p className="text-gray-400 text-[15px] sm:text-base leading-relaxed mt-4 max-w-3xl">
            {t.aboutStack}
          </p>

          {/* Estadísticas */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mt-10 pt-8 border-t border-white/[0.08]">
            {t.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-silver text-2xl sm:text-[34px] font-semibold tracking-tight">
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm mt-1.5 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Modal de detalle del proyecto */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title[locale]}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.3, ease }}
              onClick={(e) => e.stopPropagation()}
              className="no-scrollbar relative w-full max-w-lg lg:max-w-5xl max-h-[90vh] lg:max-h-[640px] overflow-y-auto lg:overflow-hidden rounded-3xl bg-[#0f0f0f] border border-white/10 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] flex flex-col lg:flex-row"
            >
              {/* Botón cerrar */}
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t.close}
                className="absolute top-4 right-4 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-black/50 border border-white/10 text-gray-300 hover:bg-black/80 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Imagen — arriba en móvil, columna izquierda en escritorio */}
              <div className="relative shrink-0 overflow-hidden bg-[radial-gradient(ellipse_at_top,#1f1f1f,#0b0b0b_70%)] aspect-[16/10] lg:aspect-auto lg:w-[52%] lg:h-auto flex items-center justify-center p-3 sm:p-4 lg:p-7 rounded-t-3xl lg:rounded-t-none lg:rounded-l-3xl border-b lg:border-b-0 lg:border-r border-white/[0.06]">
                <Image
                  src={selected.image}
                  alt={selected.title[locale]}
                  width={1600}
                  height={900}
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="w-auto h-auto max-w-full max-h-full object-contain rounded-xl shadow-2xl ring-1 ring-white/10"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                  }}
                />
              </div>

              {/* Contenido — columna derecha en escritorio, con scroll propio */}
              <div className="flex flex-col lg:w-[48%] lg:min-h-0">
              <div className="no-scrollbar lg:flex-1 lg:min-h-0 lg:overflow-y-auto p-6 sm:p-8 lg:p-9 lg:pb-6">
                <div className="flex flex-wrap items-center gap-2 mb-3 pr-10">
                  <StatusBadge project={selected} t={t} />
                  <span className="inline-flex items-center rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-medium text-gray-400">
                    {selected.category[locale]}
                  </span>
                </div>

                <h3 className="text-2xl lg:text-[28px] font-bold text-white leading-tight tracking-tight">
                  {selected.title[locale]}
                </h3>

                {/* Descripción */}
                <p className="text-gray-400 text-[15px] leading-relaxed mt-4">
                  {selected.description[locale]}
                </p>

                {selected.note && (
                  <div className="mt-5 flex gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <p className="text-sm leading-relaxed text-emerald-100/90">{selected.note[locale]}</p>
                  </div>
                )}

                {/* Tecnologías */}
                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
                    {t.techUsed}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {techList(selected, locale).map((tech) => (
                      <span
                        key={tech}
                        className="text-sm px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-gray-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

                {/* Botones — siempre visibles al pie en escritorio */}
                <div className="flex flex-col gap-2.5 px-6 pb-6 sm:px-8 sm:pb-8 lg:px-9 lg:pb-8 lg:pt-5 lg:border-t lg:border-white/[0.06] lg:bg-[#0f0f0f]">
                  {selected.demoUrl !== "#" ? (
                    <a
                      href={selected.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-colors"
                    >
                      {selected.demoLabel?.[locale] ?? t.openProject}
                      {selected.demoUrl.includes("wa.me") ? (
                        <MessageCircle className="w-4 h-4" />
                      ) : (
                        <ExternalLink className="w-4 h-4" />
                      )}
                    </a>
                  ) : (
                    <span className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-gray-400 font-medium">
                      {t.comingSoon}
                    </span>
                  )}

                  {selected.links?.map((link) => {
                    const Icon = linkIcon(link.href);
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-medium hover:bg-white/[0.08] hover:border-white/20 transition-colors"
                      >
                        <Icon className="w-4 h-4" />
                        {link.label[locale]}
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
