"use client";

import React, { useEffect, useState, useRef } from "react";
import { MapPin, Truck, HeartHandshake, Bike, ExternalLink } from "lucide-react";
import { motion, useInView } from "framer-motion";

interface Language {
  name: string;
  level: string;
  percentage: number;
}

const languages: Language[] = [
  { name: "Español", level: "Nativo", percentage: 100 },
  { name: "Inglés", level: "A2 (Pre-Intermedio)", percentage: 45 }
];

interface InfoCard {
  title: string;
  desc: string;
  icon: React.ReactNode;
  link?: string;
}

function LanguageBar({ lang }: { lang: Language }) {
  const barRef = useRef<HTMLDivElement>(null);
  const isBarInView = useInView(barRef, { once: true });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (isBarInView) {
      setWidth(lang.percentage);
    }
  }, [isBarInView, lang.percentage]);

  return (
    <div className="backdrop-blur-md bg-white/70 dark:bg-neutral-900/40 border border-black/[0.06] dark:border-white/[0.06] rounded-2xl p-5 shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-extrabold text-base text-gray-900 dark:text-white">{lang.name}</h4>
        <span className="text-xs font-extrabold text-blue-600 dark:text-indigo-400 bg-blue-50 dark:bg-indigo-950/40 px-3 py-1 rounded-full border border-blue-100/30 dark:border-indigo-900/20">
          {lang.level}
        </span>
      </div>
      <div ref={barRef} className="w-full h-2 bg-gray-100 dark:bg-neutral-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-indigo-500 dark:to-purple-500 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function AdditionalDetails() {
  const cardsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardsRef, { once: true, margin: "-100px" });

  const infoCards: InfoCard[] = [
    {
      title: "Licencias A y B",
      desc: "Dispongo de licencias Tipo A y B habilitadas para conducir motocicletas y automóviles.",
      icon: (
        <svg className="w-6 h-6 text-blue-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Ubicación",
      desc: "Ricaurte, Cuenca - Ecuador. Haz clic para ver en Google Maps.",
      icon: <MapPin className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      link: "https://maps.app.goo.gl/1UFppPVEig8ZJ3xX8"
    },
    {
      title: "Automóvil Propio",
      desc: "Dispongo de carro propio para garantizar mi puntualidad y ofrecer soporte logístico inmediato.",
      icon: <Truck className="w-6 h-6 text-purple-600 dark:text-indigo-400" />
    },
    {
      title: "Motocicleta Propia",
      desc: "Dispongo de moto propia para traslados más rápidos y entregas ágiles dentro de la ciudad.",
      icon: <Bike className="w-6 h-6 text-pink-600 dark:text-indigo-400" />
    }
  ];

  return (
    <section id="detalles-adicionales" className="py-16 sm:py-20 relative">
      <div className="w-[90%] max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Languages (Section 7) */}
          <div className="lg:col-span-5">
            <h2 className="text-xs font-bold tracking-widest text-blue-600 dark:text-indigo-400 uppercase mb-3">
              Idiomas
            </h2>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6 sm:mb-8">
              Lenguajes y Comunicación
            </h3>
            <div className="w-12 h-1 bg-blue-600 dark:bg-indigo-500 mb-6 sm:mb-8 rounded-full" />

            <div className="space-y-4 sm:space-y-6">
              {languages.map((lang) => (
                <LanguageBar key={lang.name} lang={lang} />
              ))}
            </div>

            {/* Additional info badge */}
            <div className="mt-6 sm:mt-8 flex items-center gap-3 p-4 bg-gray-50 dark:bg-neutral-900/40 border border-black/[0.05] dark:border-white/[0.05] rounded-2xl">
              <HeartHandshake className="text-blue-500 shrink-0" size={18} />
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-normal font-medium">
                Tengo facilidad para relacionarme de forma empática y profesional con clientes nacionales y extranjeros.
              </p>
            </div>
          </div>

          {/* Right Column: Additional Info Cards (Section 8) */}
          <div ref={cardsRef} className="lg:col-span-7">
            <h2 className="text-xs font-bold tracking-widest text-blue-600 dark:text-indigo-400 uppercase mb-3">
              Logística
            </h2>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6 sm:mb-8">
              Información Adicional
            </h3>
            <div className="w-12 h-1 bg-blue-600 dark:bg-indigo-500 mb-6 sm:mb-8 rounded-full" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {infoCards.map((card, idx) => {
                const CardWrapper = card.link ? "a" : "div";
                const cardProps = card.link
                  ? {
                      href: card.link,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "block h-full cursor-pointer group/card",
                    }
                  : { className: "block h-full" };

                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="backdrop-blur-md bg-white/70 dark:bg-neutral-900/40 border border-black/[0.06] dark:border-white/[0.06] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden"
                  >
                    <CardWrapper {...cardProps}>
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-neutral-800/40 border border-black/[0.04] dark:border-white/[0.04] flex items-center justify-center">
                          {card.icon}
                        </div>
                        {card.link && (
                          <span className="text-gray-400 group-hover/card:text-blue-500 dark:group-hover/card:text-indigo-400 transition-colors">
                            <ExternalLink size={14} />
                          </span>
                        )}
                      </div>
                      <h4 className="font-extrabold text-sm text-gray-900 dark:text-white mb-1.5 flex items-center gap-1.5">
                        {card.title}
                      </h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-normal">{card.desc}</p>
                    </CardWrapper>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
