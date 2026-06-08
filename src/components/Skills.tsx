"use client";

import React, { useRef, useEffect, useState } from "react";
import { Sparkles, Terminal, Code, Users, CheckCircle, Award } from "lucide-react";
import { motion, useInView } from "framer-motion";

interface SkillItem {
  name: string;
  level: number; // percentage
  desc?: string;
}

const professionalSkills: SkillItem[] = [
  { name: "Capacidad de Negociación", level: 92, desc: "Asesoramiento comercial, persuasión y cierre de ventas efectivas." },
  { name: "Atención al Cliente", level: 95, desc: "Experiencia directa en Spa, barbería y bodega." },
  { name: "Gestión de Inventarios", level: 88, desc: "Organización física e informática de bodegas." },
  { name: "Trabajo en Equipo", level: 95, desc: "Colaboración proactiva y comunicación asertiva." },
  { name: "Organización & Logística", level: 92, desc: "Administración del almacenamiento y despachos." },
  { name: "Responsabilidad & Ética", level: 98, desc: "Compromiso absoluto con políticas y puntualidad." },
  { name: "Comunicación Efectiva", level: 90, desc: "Facilidad de palabra y resolución de conflictos." },
  { name: "Adaptabilidad al Cambio", level: 95, desc: "Rápido aprendizaje de procesos y sistemas." }
];

const technicalSkills: SkillItem[] = [
  { name: "Ofimática (Word, PowerPoint)", level: 95 },
  { name: "Microsoft Excel (Fórmulas, Tablas)", level: 85 },
  { name: "GitHub & Control de Versiones", level: 80 },
  { name: "HTML & CSS", level: 90 },
  { name: "JavaScript / TypeScript", level: 85 },
  { name: "Python", level: 75 },
  { name: "Angular", level: 80 },
  { name: "React", level: 75 },
  { name: "Spring Boot & Backend", level: 70 },
  { name: "Soporte Técnico / TICs", level: 90 }
];

function SkillCard({ skill, index, delayOffset }: { skill: SkillItem; index: number; delayOffset: number }) {
  const barRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(barRef, { once: true });
  const [animatedWidth, setAnimatedWidth] = useState(0);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setAnimatedWidth(skill.level);
      }, index * 80 + 100);
      return () => clearTimeout(timer);
    }
  }, [isInView, skill.level, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 + delayOffset }}
      className="backdrop-blur-md bg-white/60 dark:bg-neutral-900/30 border border-black/[0.05] dark:border-white/[0.05] p-4.5 rounded-2xl flex flex-col justify-between hover:border-black/[0.1] dark:hover:border-white/[0.1] hover:-translate-y-0.5 transition-all duration-300"
    >
      <div>
        <div className="flex justify-between items-center mb-1.5">
          <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">{skill.name}</h4>
          <span className="text-[10px] sm:text-xs font-semibold text-blue-600 dark:text-indigo-400 tabular-nums">
            {skill.level}%
          </span>
        </div>
        {skill.desc && (
          <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 leading-normal mb-3 font-normal">
            {skill.desc}
          </p>
        )}
      </div>

      <div ref={barRef} className="w-full h-1.5 bg-gray-100 dark:bg-neutral-800 rounded-full overflow-hidden mt-1">
        <div
          className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-indigo-500 dark:to-purple-500 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${animatedWidth}%` }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<"profesional" | "tecnico">("profesional");

  return (
    <section id="habilidades" className="py-16 sm:py-20 bg-gray-50/50 dark:bg-neutral-900/20 relative">
      <div className="w-[90%] max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-bold tracking-widest text-blue-600 dark:text-indigo-400 uppercase mb-3">
            Habilidades
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Competencias Destacadas
          </p>
          <div className="w-12 h-1 bg-blue-600 dark:bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center mb-12">
          <div className="backdrop-blur-md bg-white/70 dark:bg-black/30 border border-black/[0.06] dark:border-white/[0.06] p-1 rounded-2xl flex gap-1 shadow-sm">
            <button
              onClick={() => setActiveTab("profesional")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === "profesional"
                  ? "bg-white dark:bg-neutral-900 text-blue-600 dark:text-indigo-400 border border-black/[0.05] dark:border-white/[0.05] shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              }`}
            >
              <Users size={14} />
              Profesionales & Blandas
            </button>
            <button
              onClick={() => setActiveTab("tecnico")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === "tecnico"
                  ? "bg-white dark:bg-neutral-900 text-blue-600 dark:text-indigo-400 border border-black/[0.05] dark:border-white/[0.05] shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              }`}
            >
              <Terminal size={14} />
              Técnicas & Software
            </button>
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {activeTab === "profesional"
            ? professionalSkills.map((skill, idx) => (
                <SkillCard key={skill.name} skill={skill} index={idx} delayOffset={0} />
              ))
            : technicalSkills.map((skill, idx) => (
                <SkillCard key={skill.name} skill={skill} index={idx} delayOffset={0} />
              ))}
        </div>

        {/* Dynamic quote footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center border-t border-gray-200/50 dark:border-white/5 pt-8 max-w-xl mx-auto"
        >
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
            &ldquo;Habilidades lógicas obtenidas a través de la programación aplicadas para resolver
            problemas operativos diarios en áreas de venta y logística.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
