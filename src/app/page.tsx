"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ParticlesBackground from "@/components/ParticlesBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import AdditionalDetails from "@/components/AdditionalDetails";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Elegant loading delay to simulate initial bundle hydration and premium entrance
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          /* Premium Loading Screen */
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-[#030303] flex flex-col items-center justify-center text-white"
          >
            {/* Ambient Background Glow */}
            <div className="absolute w-[300px] h-[300px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="flex flex-col items-center gap-6 z-10">
              {/* Logo / Monogram */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex items-center gap-2"
              >
                <span className="w-3.5 h-3.5 rounded-full bg-indigo-500 animate-pulse" />
                <h1 className="text-2xl font-black tracking-widest uppercase">
                  EDPA<span className="text-indigo-400">.</span>
                </h1>
              </motion.div>

              {/* Progress bar wrapper */}
              <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "easeInOut",
                  }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
                />
              </div>

              {/* Loading Subtext */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-[10px] uppercase font-bold tracking-widest text-gray-400"
              >
                Edisson Daniel Padilla Avila
              </motion.p>
            </div>
          </motion.div>
        ) : (
          /* Main Application Page */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative min-h-screen flex flex-col"
          >
            {/* Animated interactive particles in the background */}
            <ParticlesBackground />

            {/* Floating Navigation Header */}
            <Navbar />

            {/* Content Sections */}
            <main className="flex-1">
              {/* SECTION 1 - HERO */}
              <Hero />

              {/* SECTION 2 - SOBRE MÍ */}
              <AboutMe />

              {/* SECTION 3 - EXPERIENCIA LABORAL */}
              <Experience />

              {/* SECTION 4 - HABILIDADES */}
              <Skills />

              {/* SECTION 5 - EDUCACIÓN */}
              <Education />

              {/* SECTION 6 - CERTIFICACIONES */}
              <Certifications />

              {/* SECTIONS 7 & 8 - IDIOMAS & INFORMACIÓN ADICIONAL */}
              <AdditionalDetails />

              {/* SECTION 9 - CONTACTO */}
              <Contact />
            </main>

            {/* SECTION 10 - FOOTER */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
