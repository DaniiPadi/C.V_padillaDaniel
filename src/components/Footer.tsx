"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="py-12 bg-white dark:bg-black/90 border-t border-black/[0.06] dark:border-white/[0.06] relative">
      <div className="w-[90%] max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left column - Copyright */}
        <div className="text-center sm:text-left">
          <p className="text-xs font-bold text-gray-900 dark:text-gray-100 tracking-tight">
            Edisson Daniel Padilla Avila
          </p>
          <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 font-medium">
            © {new Date().getFullYear()} Todos los derechos reservados.
          </p>
        </div>

        {/* Center - Design philosophy */}
        <div className="hidden md:block text-center">
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold uppercase tracking-wider">
            Luxury Minimalist Digital Resume
          </p>
        </div>

        {/* Right column - Back to top */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 dark:bg-neutral-800/40 border border-black/[0.05] dark:border-white/[0.05] text-[10px] sm:text-xs font-bold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-neutral-800 transition-all cursor-pointer"
        >
          Volver arriba
          <ArrowUp size={12} />
        </button>

      </div>
    </footer>
  );
}
