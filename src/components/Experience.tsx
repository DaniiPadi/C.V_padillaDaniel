"use client";

import React, { useState } from "react";
import { Briefcase, Calendar, ChevronDown, CheckCircle2, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  shortDesc: string;
  responsibilities: string[];
  skills: string[];
  type: "Comercial/Logística" | "Técnico" | "Servicios";
}

const experiences: ExperienceItem[] = [
  {
    id: "ecuaminerales",
    company: "ECUAMINERALES (KEIKOTECH)",
    role: "Practicante TIC",
    period: "2025 - 2026",
    location: "Cuenca, Ecuador",
    shortDesc: "Prácticas preprofesionales en el área de Tecnologías de la Información y Comunicación, desarrollando soluciones de software y brindando soporte técnico.",
    responsibilities: [
      "Desarrollo y mantenimiento de componentes BackEnd utilizando Java con Spring Boot.",
      "Maquetación y lógica FrontEnd en interfaces web con Angular y React.",
      "Apoyo en el desarrollo de aplicaciones móviles con Android nativo y Flutter.",
      "Escritura de scripts de automatización y procesamiento de datos en Python.",
      "Testing de sistemas, QA y redacción de documentación técnica de software en desarrollo.",
      "Soporte técnico integral de sistemas en producción y redes corporativas."
    ],
    skills: ["Spring Boot", "React", "Angular", "Python", "Flutter", "Soporte Técnico", "QA Testing"],
    type: "Técnico"
  },
  {
    id: "diana-padilla",
    company: "DIANA PADILLA ESTÉTICA & SPA",
    role: "Community Manager & Barbero Profesional",
    period: "2022 - 2025",
    location: "Cuenca, Ecuador",
    shortDesc: "Encargado de la imagen digital del negocio, la gestión operativa de agendas y la prestación de servicios premium de barbería y atención directa.",
    responsibilities: [
      "Administración estratégica de redes sociales (Instagram, TikTok, Facebook) para captación de clientes.",
      "Diseño y creación de contenido multimedia (fotos, videos, promociones) y redacción de copys.",
      "Atención al cliente personalizada y gestión digital de citas y reservas.",
      "Servicio especializado y profesional de barbería y estilismo masculino.",
      "Fidelización de clientes a través de un servicio de calidad premium y asesoramiento de imagen."
    ],
    skills: ["Marketing Digital", "Atención al Cliente", "Creación de Contenido", "Gestión de Citas", "Fidelización"],
    type: "Comercial/Logística"
  },
  {
    id: "sparco",
    company: "SPARCO - EDMONZAR",
    role: "Asistente de Bodega",
    period: "2022 - 2024",
    location: "Cuenca, Ecuador",
    shortDesc: "Soporte clave en la administración física e informática de almacenamiento, control de mercancías y despacho comercial.",
    responsibilities: [
      "Control, registro y actualización periódica de inventarios físicos e informáticos de bodega.",
      "Atención directa al cliente, resolución de dudas técnicas y soporte post-venta.",
      "Organización sistemática de productos, codificación, estiba y optimización del espacio de almacenamiento.",
      "Preparación, embalaje y despacho logístico de pedidos y facturación básica.",
      "Apoyo activo en la gestión de ventas del establecimiento comercial."
    ],
    skills: ["Gestión de Inventarios", "Logística", "Atención al Cliente", "Ventas", "Organización"],
    type: "Comercial/Logística"
  },
  {
    id: "areas-verdes",
    company: "MANTENIMIENTO DE ÁREAS VERDES",
    role: "Operador de Mantenimiento",
    period: "2022 - 2025",
    location: "Cuenca, Ecuador",
    shortDesc: "Gestión autónoma y responsable en el cuidado, diseño y mantenimiento de espacios verdes residenciales y comunitarios.",
    responsibilities: [
      "Organización y planificación de cronogramas de trabajo de jardinería y mantenimiento.",
      "Uso responsable y operativo de maquinaria, herramientas especializadas y químicos de cuidado vegetal.",
      "Limpieza, poda, abonado, control de plagas y mantenimiento estético de espacios abiertos.",
      "Garantía de cumplimiento de normas de seguridad física en el área de trabajo doméstico y comercial."
    ],
    skills: ["Organización Operativa", "Cuidado de Espacios", "Planificación", "Trabajo Autónomo"],
    type: "Servicios"
  }
];

export default function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>("ecuaminerales");

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experiencia" className="py-16 sm:py-20 relative">
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="w-[90%] max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-xs font-bold tracking-widest text-blue-600 dark:text-indigo-400 uppercase mb-3">
            Trayectoria
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Experiencia Laboral
          </p>
          <div className="w-12 h-1 bg-blue-600 dark:bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline container */}
        <div className="relative border-l-2 border-gray-200 dark:border-neutral-800 ml-2 sm:ml-4 md:ml-32 pl-5 sm:pl-6 md:pl-8 space-y-8 sm:space-y-10 py-4">
          {experiences.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            const isTech = exp.type === "Técnico";

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute -left-[27px] sm:-left-[31px] md:-left-[39px] w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 bg-white dark:bg-neutral-950 transition-colors duration-300 ${
                    isExpanded
                      ? "border-blue-600 dark:border-indigo-500 ring-4 ring-blue-100 dark:ring-indigo-950/50"
                      : "border-gray-300 dark:border-neutral-700"
                  }`}
                />

                {/* Left Side Year Label (Hidden on mobile) */}
                <div className="hidden md:block absolute -left-36 top-0 text-right w-24">
                  <p className="font-bold text-sm text-gray-900 dark:text-white">{exp.period}</p>
                  <p className="text-[10px] font-semibold tracking-wider text-gray-400 dark:text-gray-500 uppercase mt-0.5">
                    {exp.type}
                  </p>
                </div>

                {/* Card */}
                <div className="backdrop-blur-md bg-white/70 dark:bg-neutral-900/40 border border-black/[0.06] dark:border-white/[0.06] rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md">
                  {/* Card Header (always visible) */}
                  <button
                    onClick={() => toggleExpand(exp.id)}
                    className="w-full text-left p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      {/* Mobile Year Badge */}
                      <div className="md:hidden inline-flex items-center gap-1 text-[11px] font-bold text-gray-500 dark:text-gray-400 mb-2">
                        <Calendar size={11} />
                        {exp.period}
                      </div>

                      <div className="flex items-center gap-2">
                        <h3 className="font-black text-base sm:text-lg text-gray-900 dark:text-white">
                          {exp.company}
                        </h3>
                        {isTech && (
                          <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full">
                            Tech
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mt-1 flex items-center gap-1.5">
                        <Briefcase size={13} className="text-gray-400" />
                        {exp.role}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 sm:self-center self-start">
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-gray-400 dark:text-gray-500">
                        <MapPin size={11} />
                        {exp.location}
                      </span>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-7 h-7 rounded-full bg-gray-50 dark:bg-neutral-800/40 border border-black/[0.05] dark:border-white/[0.05] flex items-center justify-center text-gray-500 hover:text-gray-900 dark:hover:text-white"
                      >
                        <ChevronDown size={14} />
                      </motion.div>
                    </div>
                  </button>

                  {/* Expanded Content */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-t border-gray-100 dark:border-white/5 overflow-hidden"
                      >
                        <div className="p-5 bg-gray-50/30 dark:bg-neutral-900/20">
                          {/* Short description */}
                          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 italic">
                            {exp.shortDesc}
                          </p>

                          {/* Responsibilities list */}
                          <div className="space-y-2.5 mb-6">
                            {exp.responsibilities.map((resp, rIdx) => (
                              <div key={rIdx} className="flex items-start gap-2.5">
                                <CheckCircle2 size={14} className="text-blue-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                                <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-normal">
                                  {resp}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Skills Tags */}
                          <div className="flex flex-wrap gap-2">
                            {exp.skills.map((skill) => (
                              <span
                                key={skill}
                                className="text-[10px] sm:text-[11px] font-medium px-2.5 py-1 bg-white dark:bg-neutral-800 border border-black/[0.06] dark:border-white/[0.06] text-gray-600 dark:text-gray-400 rounded-full"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
