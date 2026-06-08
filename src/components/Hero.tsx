"use client";

import React, { useRef } from "react";
import { Download, MessageCircle, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (centerY - y) / 15;
    const rotateY = (x - centerX) / 15;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <section
      id="hero"
      className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-600/10 dark:bg-indigo-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-indigo-600/5 dark:bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="w-[90%] max-w-5xl mx-auto flex flex-col md:flex-row gap-8 md:gap-10 items-center">
        {/* Left Info Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-indigo-950/40 border border-blue-100/50 dark:border-indigo-900/40 text-blue-600 dark:text-indigo-400 text-xs font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
            Disponible para Nuevas Oportunidades
          </div>

          {/* Name */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight text-gray-900 dark:text-white leading-[1.1] mb-4">
            Edisson Daniel <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-indigo-400 dark:to-purple-400">
              Padilla Avila
            </span>
          </h1>

          {/* Headline */}
          <p className="text-[10px] sm:text-sm lg:text-base font-bold text-gray-700 dark:text-gray-200 tracking-wide mb-6 uppercase border-b border-gray-100 dark:border-white/5 pb-3 w-full">
            Atención al Cliente • Ventas • Gestión de Inventarios • Representación de Marca
          </p>

          {/* Description */}
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-xl">
            Profesional responsable y organizado con experiencia en atención al cliente, ventas,
            manejo de inventarios y apoyo logístico. Actualmente estudiante de Desarrollo de Software
            con habilidades tecnológicas que complementan la gestión comercial y operativa.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href="/CV_Padilla_Daniel.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-medium text-sm hover:bg-gray-800 dark:hover:bg-gray-100 shadow-lg shadow-black/10 dark:shadow-white/5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <Download size={16} />
              Ver / Descargar Hoja de Vida
            </a>
            <a
              href="https://wa.me/593993851170"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 bg-white dark:bg-black/40 text-gray-800 dark:text-gray-200 border border-black/10 dark:border-white/10 rounded-xl font-medium text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <MessageCircle size={16} className="text-green-500 fill-green-500/10" />
              Contactar por WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Right Card Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex-shrink-0 flex justify-center items-center order-1 md:order-2"
        >
          {/* Card Container for 3D effect */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-52 sm:w-64 md:w-72 lg:w-80 aspect-[3/4] bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md border border-white/20 dark:border-white/5 rounded-3xl p-2.5 sm:p-3 shadow-2xl transition-all duration-150 ease-out cursor-grab active:cursor-grabbing"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Inner frame with actual img tag */}
            <div className="w-full h-full rounded-2xl overflow-hidden border border-black/5 dark:border-white/5 bg-gray-200 dark:bg-neutral-800 relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/profile.jpg"
                alt="Edisson Daniel Padilla Avila"
                className="w-full h-full object-cover object-top"
              />
              {/* Overlay shadow for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating tag on the card */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 backdrop-blur-lg bg-black/60 dark:bg-neutral-950/70 border border-white/10 rounded-xl p-2.5 sm:p-3 text-white text-center shadow-lg">
              <p className="font-bold text-xs sm:text-sm tracking-wide">Edisson D. Padilla A.</p>
              <p className="text-[9px] sm:text-[10px] text-gray-300 font-medium uppercase mt-0.5">
                Desarrollo de Software & Comercial
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50 text-xs text-gray-500 dark:text-gray-400">
        <span>Desliza para ver más</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </div>
    </section>
  );
}
