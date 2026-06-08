"use client";

import React, { useEffect, useState, useRef } from "react";
import { User, Target, Heart, ArrowRight, ShieldCheck, BadgeCheck, CheckCircle } from "lucide-react";
import { motion, useInView } from "framer-motion";

interface CounterProps {
  target: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}

function Counter({ target, duration = 1.5, prefix = "", suffix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = target;
      if (start === end) {
        setCount(end);
        return;
      }
      
      const totalMs = duration * 1000;
      const incrementTime = Math.max(Math.floor(totalMs / end), 20);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="tabular-nums font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white">
      {prefix}{count}{suffix}
    </span>
  );
}

const tabs = [
  {
    id: "perfil",
    label: "Perfil Profesional",
    icon: User,
    color: "from-blue-500 to-indigo-500",
    content:
      "Profesional organizado, dinámico y responsable con experiencia integral en atención al cliente, ventas directas, gestión de inventarios y logística. Actualmente estudiante de la carrera de Desarrollo de Software, lo que me aporta herramientas lógicas e informáticas avanzadas para optimizar la administración de bodegas, reportes operativos y control digital. Me destaco por mi proactividad, puntualidad y capacidad para integrarme rápidamente en equipos multidisciplinarios.",
  },
  {
    id: "objetivos",
    label: "Objetivos",
    icon: Target,
    color: "from-indigo-500 to-purple-500",
    content:
      "Mi meta principal es integrarme en una organización dinámica donde pueda aplicar mi experiencia comercial y de soporte logístico. Busco contribuir activamente a la optimización de procesos de almacenamiento, la mejora de relaciones con clientes y aportar un enfoque innovador utilizando mis habilidades de programación para solucionar problemas informáticos y operativos cotidianos.",
  },
  {
    id: "valores",
    label: "Valores",
    icon: Heart,
    color: "from-purple-500 to-pink-500",
    content:
      "Mi trabajo se rige bajo pilares de ética profesional, honestidad y respeto absoluto. Considero que la puntualidad y la organización son vitales para el éxito operativo. Asimismo, poseo un fuerte compromiso con el trabajo en equipo, la proactividad comercial, la empatía en la atención directa y un espíritu de constante auto-superación y aprendizaje continuo.",
  },
];

export default function AboutMe() {
  const [selectedTab, setSelectedTab] = useState(tabs[0].id);

  return (
    <section id="sobre-mi" className="py-20 bg-gray-50/50 dark:bg-neutral-900/20 relative">
      <div className="w-[90%] max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-blue-600 dark:text-indigo-400 uppercase mb-3">
            Presentación
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Sobre Mí
          </p>
          <div className="w-12 h-1 bg-blue-600 dark:bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {/* Stat 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-white dark:bg-black/30 border border-black/[0.06] dark:border-white/[0.06] rounded-2xl p-5 text-center flex flex-col items-center justify-center shadow-sm"
          >
            <Counter target={3} suffix="+" />
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-medium">
              Años de Experiencia Laboral
            </span>
          </motion.div>

          {/* Stat 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white dark:bg-black/30 border border-black/[0.06] dark:border-white/[0.06] rounded-2xl p-5 text-center flex flex-col items-center justify-center shadow-sm"
          >
            <Counter target={10} suffix="+" />
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-medium">
              Certificaciones & Cursos
            </span>
          </motion.div>

          {/* Stat 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-white dark:bg-black/30 border border-black/[0.06] dark:border-white/[0.06] rounded-2xl p-5 text-center flex flex-col items-center justify-center shadow-sm"
          >
            <span className="font-extrabold text-xl sm:text-2xl text-gray-900 dark:text-white">
              Tipo A y B
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-3 font-medium">
              Licencias de Conducir
            </span>
          </motion.div>

          {/* Stat 4 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-white dark:bg-black/30 border border-black/[0.06] dark:border-white/[0.06] rounded-2xl p-5 text-center flex flex-col items-center justify-center shadow-sm"
          >
            <span className="font-extrabold text-xl sm:text-2xl text-blue-600 dark:text-indigo-400">
              Medio Tiempo
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-3 font-medium">
              Disponibilidad Laboral
            </span>
          </motion.div>
        </div>

        {/* Interactive Cards & Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Navigation Cards Left */}
          <div className="md:col-span-5 flex flex-col gap-3.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = selectedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`group relative w-full text-left p-4.5 rounded-2xl border transition-all duration-300 flex items-center gap-4 cursor-pointer overflow-hidden ${
                    isSelected
                      ? "bg-white dark:bg-neutral-900 border-black/[0.08] dark:border-white/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.02)] dark:shadow-[0_4px_25px_rgba(0,0,0,0.2)]"
                      : "bg-transparent border-transparent hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                  }`}
                >
                  {/* Icon Wrapper */}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isSelected
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/10 dark:shadow-none"
                        : "bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-400 group-hover:bg-gray-200 dark:group-hover:bg-neutral-700"
                    }`}
                  >
                    <Icon size={18} />
                  </div>

                  {/* Label */}
                  <div className="flex-1">
                    <p
                      className={`text-sm font-bold transition-colors ${
                        isSelected ? "text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {tab.label}
                    </p>
                  </div>

                  {/* Arrow indicator */}
                  <ArrowRight
                    size={14}
                    className={`transition-all duration-300 ${
                      isSelected
                        ? "opacity-100 translate-x-0 text-blue-600 dark:text-indigo-400"
                        : "opacity-0 -translate-x-2 text-gray-400 group-hover:opacity-50"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Details Content Right */}
          <div className="md:col-span-7">
            <div className="h-full bg-white dark:bg-neutral-900/60 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden">
              {/* background subtle aura */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-600/5 to-purple-500/5 blur-3xl pointer-events-none" />
              
              <div>
                {/* Active Tab Heading */}
                <div className="flex items-center gap-3 mb-6">
                  {React.createElement(tabs.find((t) => t.id === selectedTab)!.icon, {
                    size: 20,
                    className: "text-blue-600 dark:text-indigo-400",
                  })}
                  <h3 className="text-base font-extrabold text-gray-900 dark:text-white">
                    {tabs.find((t) => t.id === selectedTab)!.label}
                  </h3>
                </div>

                {/* Tab content text */}
                <motion.p
                  key={selectedTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed font-normal"
                >
                  {tabs.find((t) => t.id === selectedTab)!.content}
                </motion.p>
              </div>

              {/* Extra badges for credibility */}
              <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5 flex flex-wrap gap-3">
                <div className="flex items-center gap-1 text-[11px] font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-neutral-800/40 px-2.5 py-1 rounded-full">
                  <ShieldCheck size={12} className="text-green-500" />
                  Perfil Verificado
                </div>
                <div className="flex items-center gap-1 text-[11px] font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-neutral-800/40 px-2.5 py-1 rounded-full">
                  <BadgeCheck size={12} className="text-blue-500" />
                  Ecuador Cédula Activa
                </div>
                <div className="flex items-center gap-1 text-[11px] font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-neutral-800/40 px-2.5 py-1 rounded-full">
                  <CheckCircle size={12} className="text-indigo-500" />
                  Movilidad Cuenca
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
