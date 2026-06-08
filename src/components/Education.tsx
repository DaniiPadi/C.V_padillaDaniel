"use client";

import React from "react";
import { GraduationCap, Landmark, Calendar, Award } from "lucide-react";
import { motion } from "framer-motion";

interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  status: "Completado" | "Cursando" | "Inconcluso";
  details: string[];
}

const educationHistory: EducationItem[] = [
  {
    institution: "Instituto Superior Tecnológico Sudamericano",
    degree: "Tecnología Superior en Desarrollo de Software",
    period: "2024 - Presente",
    status: "Cursando",
    details: [
      "Actualmente cursando el Tercer Ciclo.",
      "Enfoque en desarrollo de aplicaciones web y móviles, bases de datos relacionales y no relacionales, estructuras de datos y metodologías ágiles de desarrollo.",
      "Participación en proyectos prácticos grupales de desarrollo de software y soporte de sistemas."
    ]
  },
  {
    institution: "Universidad de Cuenca",
    degree: "Ingeniería en Ciencias de la Computación",
    period: "2022 - 2023",
    status: "Inconcluso",
    details: [
      "Cursados y aprobados ciclos iniciales de la ingeniería.",
      "Fundamentación sólida en lógica matemática, algoritmos básicos, programación estructurada y teoría informática."
    ]
  },
  {
    institution: "Unidad Educativa de FF.AA Colegio Militar #4 Abdón Calderón",
    degree: "Bachillerato General Unificado",
    period: "2016 - 2022",
    status: "Completado",
    details: [
      "Instrucción secundaria y primaria bajo régimen de valores, disciplina y liderazgo.",
      "Graduado con excelente historial académico y de conducta."
    ]
  }
];

export default function Education() {
  return (
    <section id="educacion" className="py-20 relative">
      <div className="w-[90%] max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-blue-600 dark:text-indigo-400 uppercase mb-3">
            Formación
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Educación y Estudios
          </p>
          <div className="w-12 h-1 bg-blue-600 dark:bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Education List */}
        <div className="flex flex-col gap-6">
          {educationHistory.map((edu, idx) => {
            const isCompleted = edu.status === "Completado";
            const isCurrent = edu.status === "Cursando";

            return (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="backdrop-blur-md bg-white/70 dark:bg-neutral-900/40 border border-black/[0.06] dark:border-white/[0.06] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 justify-between items-start shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Left side: Icon & Title */}
                <div className="flex gap-4 items-start flex-1">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-indigo-950/40 border border-blue-100/50 dark:border-indigo-900/30 text-blue-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <h3 className="font-black text-base sm:text-lg text-gray-900 dark:text-white">
                        {edu.institution}
                      </h3>
                      {/* Status Badge */}
                      <span
                        className={`text-[9px] sm:text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                          isCurrent
                            ? "bg-green-50 dark:bg-green-950/40 border-green-200 dark:border-green-900/40 text-green-600 dark:text-green-400"
                            : isCompleted
                            ? "bg-blue-50 dark:bg-indigo-950/40 border-blue-200 dark:border-indigo-900/40 text-blue-600 dark:text-indigo-400"
                            : "bg-gray-50 dark:bg-neutral-800 border-gray-200 dark:border-neutral-700 text-gray-500 dark:text-gray-400"
                        }`}
                      >
                        {edu.status}
                      </span>
                    </div>

                    <p className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5 mb-4">
                      <Award size={14} className="text-gray-400" />
                      {edu.degree}
                    </p>

                    {/* Details Bullets */}
                    <ul className="space-y-2">
                      {edu.details.map((detail, dIdx) => (
                        <li key={dIdx} className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-normal list-disc list-inside pl-1">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right side: Period */}
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-neutral-800/40 border border-black/[0.04] dark:border-white/[0.04] px-4 py-2 rounded-2xl md:self-start self-end">
                  <Calendar size={13} />
                  {edu.period}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
