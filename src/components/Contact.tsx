"use client";

import React, { useState } from "react";
import { Phone, Mail, MessageCircle, Copy, Check, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ContactMethod {
  id: string;
  label: string;
  value: string;
  link: string;
  icon: React.ReactNode;
}

export default function Contact() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const contactMethods: ContactMethod[] = [
    {
      id: "phone",
      label: "Teléfono Móvil",
      value: "099 385 1170",
      link: "tel:+593993851170",
      icon: <Phone className="w-5 h-5 text-blue-600 dark:text-indigo-400" />
    },
    {
      id: "whatsapp",
      label: "WhatsApp Directo",
      value: "+593 99385 1170",
      link: "https://wa.me/593993851170",
      icon: <MessageCircle className="w-5 h-5 text-green-500" />
    },
    {
      id: "email",
      label: "Correo Electrónico",
      value: "padilladn2005@gmail.com",
      link: "mailto:padilladn2005@gmail.com",
      icon: <Mail className="w-5 h-5 text-red-500 dark:text-indigo-400" />
    },
    {
      id: "github",
      label: "GitHub Perfil",
      value: "github.com/DaniiPadi",
      link: "https://github.com/DaniiPadi",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 text-gray-800 dark:text-white"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      )
    }
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="contacto" className="py-20 bg-gray-50/50 dark:bg-neutral-900/20 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/5 dark:bg-indigo-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="w-[90%] max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-blue-600 dark:text-indigo-400 uppercase mb-3">
            Conexión
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Contacto y Enlaces
          </p>
          <div className="w-12 h-1 bg-blue-600 dark:bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Form / Quick Message Card */}
          <div className="md:col-span-6 flex flex-col">
            <div className="backdrop-blur-md bg-white/70 dark:bg-neutral-900/40 border border-black/[0.06] dark:border-white/[0.06] rounded-3xl p-6 sm:p-8 flex-1 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles size={16} className="text-blue-600 dark:text-indigo-400" />
                  <h3 className="font-extrabold text-lg text-gray-900 dark:text-white">¿Buscas un perfil proactivo?</h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-normal mb-8">
                  Estoy listo para aportar en el área operativa, comercial o de TICs de tu empresa. Copia mis datos de contacto directamente o envíame un mensaje directo a WhatsApp con un solo clic.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="https://wa.me/593993851170?text=Hola%20Daniel,%20vi%20tu%20sitio%20web%20y%20me%20gustaría%20conversar%20sobre%20una%20oportunidad%20laboral."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-green-500 text-white rounded-2xl font-bold text-sm hover:bg-green-600 shadow-md shadow-green-500/10 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <MessageCircle size={16} className="fill-white/10" />
                  Enviar WhatsApp de Contratación
                </a>
                
                <a
                  href="mailto:padilladn2005@gmail.com?subject=Oportunidad%20Laboral%20-%20Daniel%20Padilla"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-white dark:bg-neutral-800 border border-black/[0.06] dark:border-white/[0.06] text-gray-800 dark:text-gray-200 rounded-2xl font-bold text-sm hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send size={14} />
                  Enviar Correo Electrónico
                </a>
              </div>
            </div>
          </div>

          {/* Contact Methods List */}
          <div className="md:col-span-6 flex flex-col gap-4">
            {contactMethods.map((method) => {
              const isCopied = copiedId === method.id;

              return (
                <div
                  key={method.id}
                  className="backdrop-blur-md bg-white/70 dark:bg-neutral-900/40 border border-black/[0.06] dark:border-white/[0.06] rounded-2xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="flex items-center gap-4">
                    {/* Icon container */}
                    <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-neutral-800/40 border border-black/[0.04] dark:border-white/[0.04] flex items-center justify-center">
                      {method.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                        {method.label}
                      </p>
                      <a
                        href={method.link}
                        target={method.id === "github" || method.id === "whatsapp" ? "_blank" : undefined}
                        rel={method.id === "github" || method.id === "whatsapp" ? "noopener noreferrer" : undefined}
                        className="text-xs sm:text-sm font-extrabold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-indigo-400 transition-colors"
                      >
                        {method.value}
                      </a>
                    </div>
                  </div>

                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(method.id, method.id === "github" ? "https://github.com/DaniiPadi" : method.value.replace(/\s+/g, ""))}
                    className={`p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isCopied
                        ? "bg-green-50 dark:bg-green-950/40 border-green-200 dark:border-green-900/30 text-green-600 dark:text-green-400"
                        : "bg-white dark:bg-neutral-800 border-black/[0.06] dark:border-white/[0.06] text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-neutral-700/50"
                    }`}
                    aria-label={`Copy ${method.label}`}
                  >
                    <AnimatePresence mode="wait">
                      {isCopied ? (
                        <motion.div
                          key="check"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Check size={14} />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="copy"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Copy size={14} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href="https://wa.me/593993851170"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 p-3 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-105 shadow-green-500/20"
        >
          <MessageCircle className="w-6 h-6 fill-white/10" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out text-xs font-bold pr-1">
            Chat en WhatsApp
          </span>
        </a>
      </div>
    </section>
  );
}
