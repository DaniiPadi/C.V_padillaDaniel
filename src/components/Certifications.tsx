"use client";

import React, { useState } from "react";
import { Award, Calendar, ExternalLink, ShieldCheck, CheckCircle2, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Certification {
  name: string;
  issuer: string;
  period: string;
  category: "tecnologia" | "idiomas" | "otros";
  status: "Aprobado" | "En Curso";
  hours?: number;
  details?: string;
}

const certificationsList: Certification[] = [
  {
    name: "Barbería Profesional",
    issuer: "HDC International, Ministry of Beauty and Barber & Academia Hispana (USA - COLOMBIA)",
    period: "22 de Abril de 2025",
    category: "otros",
    status: "Aprobado",
    hours: 40,
    details: "Capacitación teórico-práctica intensiva de estilismo y barbería con evaluación práctica sobresaliente."
  },
  {
    name: "C#A: Programming Python (CPA Python)",
    issuer: "Instituto Superior Tecnológico Sudamericano & Cisco Networking Academy",
    period: "19-05-2025 a 11-07-2025",
    category: "tecnologia",
    status: "Aprobado",
    details: "Fundamentos y programación intermedia en lenguaje Python, cubriendo estructuras, colecciones, funciones y POO."
  },
  {
    name: "Instalación de CCTV",
    issuer: "Instituto Superior Tecnológico Sudamericano",
    period: "19-05-2025 a 11-07-2025",
    category: "tecnologia",
    status: "Aprobado",
    details: "Configuración y montaje físico de sistemas de circuito cerrado de televisión, cableado estructurado e integración IP."
  },
  {
    name: "Git y GitHub",
    issuer: "Instituto Superior Tecnológico Sudamericano",
    period: "27-01-2025 a 31-01-2025",
    category: "tecnologia",
    status: "Aprobado",
    details: "Flujo de trabajo colaborativo, ramificación, fusión de código, resolución de conflictos y gestión de repositorios remotos."
  },
  {
    name: "IT Essentials: PC Hardware and Software",
    issuer: "Instituto Superior Tecnológico Sudamericano & Cisco Academy",
    period: "27-01-2025 a 31-01-2025",
    category: "tecnologia",
    status: "Aprobado",
    details: "Diagnóstico de hardware, ensamblaje de computadoras, instalación de sistemas operativos y resolución de problemas informáticos."
  },
  {
    name: "Electrónica - Robot Sumo",
    issuer: "Instituto Superior Tecnológico Sudamericano",
    period: "07-07-2025 a 11-07-2025",
    category: "tecnologia",
    status: "Aprobado",
    details: "Diseño electrónico, soldadura de circuitos, programación de microcontroladores y ensamblaje de robots autónomos de competencia."
  },
  {
    name: "Inglés A2 según el MCER",
    issuer: "Instituto Superior Tecnológico Sudamericano",
    period: "01-04-2025 a 17-07-2025",
    category: "idiomas",
    status: "Aprobado",
    details: "Consolidación de comunicación gramatical e interactiva de nivel elemental básico para entornos profesionales y cotidianos."
  },
  {
    name: "Inglés Nivel A1 según el MCER",
    issuer: "Instituto Superior Tecnológico Sudamericano",
    period: "08-10-2024 al 08-02-2025",
    category: "idiomas",
    status: "Aprobado",
    details: "Introducción a la lengua extranjera, vocabulario técnico básico y estructuras elementales de conversación."
  },
  {
    name: "Comparsa 2026 - Kimsayocha y el Señor de los Delirios",
    issuer: "Instituto Superior Tecnológico Sudamericano (ED-COMPAR)",
    period: "08-10-2025 al 06-01-2026",
    category: "otros",
    status: "En Curso",
    details: "Proyecto complementario de integración cultural y artística institucional."
  },
  {
    name: "Comparsas Suda 2025",
    issuer: "Instituto Superior Tecnológico Sudamericano (ED-COMP2025)",
    period: "24-10-2024 al 06-01-2025",
    category: "otros",
    status: "Aprobado",
    details: "Proyecto institucional y extracurricular enfocado en el desarrollo de trabajo colaborativo e identidad cultural."
  }
];

export default function Certifications() {
  const [filter, setFilter] = useState<"todas" | "tecnologia" | "idiomas" | "otros">("todas");

  const filteredCerts = certificationsList.filter((cert) => {
    if (filter === "todas") return true;
    return cert.category === filter;
  });

  return (
    <section id="certificaciones" className="py-16 sm:py-20 bg-gray-50/50 dark:bg-neutral-900/20 relative">
      <div className="w-[90%] max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-bold tracking-widest text-blue-600 dark:text-indigo-400 uppercase mb-3">
            Credenciales
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Certificaciones y Cursos
          </p>
          <div className="w-12 h-1 bg-blue-600 dark:bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {["todas", "tecnologia", "idiomas", "otros"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-4 py-2 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                filter === cat
                  ? "bg-blue-600 dark:bg-indigo-500 text-white shadow-md shadow-blue-600/10 dark:shadow-none"
                  : "bg-white dark:bg-neutral-900 border border-black/[0.05] dark:border-white/[0.05] text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              }`}
            >
              {cat === "todas" ? "Todas" : cat === "tecnologia" ? "Tecnología" : cat}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => {
              const isTech = cert.category === "tecnologia";
              const isLanguage = cert.category === "idiomas";
              const isApproved = cert.status === "Aprobado";

              return (
                <motion.div
                  layout
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="backdrop-blur-md bg-white/70 dark:bg-neutral-900/40 border border-black/[0.06] dark:border-white/[0.06] rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-black/[0.1] dark:hover:border-white/[0.1] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Badge Issuer */}
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <span
                        className={`text-[9px] font-extrabold tracking-wider uppercase px-2 py-0.5 rounded-md border ${
                          isTech
                            ? "bg-blue-50 dark:bg-blue-950/40 border-blue-100 dark:border-blue-900/30 text-blue-600 dark:text-blue-400"
                            : isLanguage
                            ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-100 dark:border-indigo-900/30 text-indigo-600 dark:text-indigo-400"
                            : "bg-purple-50 dark:bg-purple-950/40 border-purple-100 dark:border-purple-900/30 text-purple-600 dark:text-purple-400"
                        }`}
                      >
                        {cert.category === "tecnologia" ? "Tecnología" : cert.category === "idiomas" ? "Idioma" : "Actividad / Curso"}
                      </span>

                      {/* Status Badge */}
                      <span className="flex items-center gap-1 text-[10px] font-bold text-gray-500 dark:text-gray-400">
                        {isApproved ? (
                          <CheckCircle2 size={12} className="text-green-500" />
                        ) : (
                          <RefreshCw size={11} className="text-yellow-500 animate-spin-slow" />
                        )}
                        {cert.status}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white mb-2 leading-snug">
                      {cert.name}
                    </h3>

                    {/* Issuer */}
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3 flex items-start gap-1">
                      <Award size={13} className="shrink-0 mt-0.5 text-gray-400" />
                      {cert.issuer}
                    </p>

                    {/* Description */}
                    {cert.details && (
                      <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-normal mb-4">
                        {cert.details}
                      </p>
                    )}
                  </div>

                  {/* Period Footer */}
                  <div className="pt-3 border-t border-gray-100 dark:border-white/5 flex items-center justify-between text-xs text-gray-400 dark:text-gray-500">
                    <span className="flex items-center gap-1 font-semibold">
                      <Calendar size={12} />
                      {cert.period}
                    </span>
                    {cert.hours && (
                      <span className="font-bold bg-gray-100 dark:bg-neutral-800 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-md">
                        {cert.hours} hrs
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
