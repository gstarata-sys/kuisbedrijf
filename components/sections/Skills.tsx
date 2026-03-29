"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Home, Building2, ChevronDown, Check } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

const ACCORDION_ITEMS = [
  {
    id: "exterieur",
    icon: Sun,
    naam: "Reiniging Exterieur",
    diensten: ["Gevelreiniging", "Dakreiniging", "Opritreiniging", "Ramenreiniging"],
  },
  {
    id: "interieur",
    icon: Home,
    naam: "Reiniging Interieur",
    diensten: ["Woningreiniging", "Kantoorschoonmaak", "Tapijt & Vloer", "Na-werf reiniging"],
  },
  {
    id: "professioneel",
    icon: Building2,
    naam: "Professioneel & Industrie",
    diensten: ["Horeca reiniging", "Industriële reiniging", "Bedrijfsreiniging", "Onderhoudscontracten"],
  },
];

export default function Skills() {
  const [openIds, setOpenIds] = useState<string[]>(["exterieur"]);

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <div
            className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "rgba(46,204,113,0.12)", color: "#2ecc71" }}
          >
            Onze Expertise
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-3">Gebouwd op kwaliteit & ervaring</h2>
          <p className="text-gray-500">
            Wij zijn actief in alle segmenten van professionele reiniging.
          </p>
        </FadeIn>

        <div className="space-y-4">
          {ACCORDION_ITEMS.map((item, i) => {
            const isOpen = openIds.includes(item.id);
            const Icon = item.icon;
            return (
              <FadeIn key={item.id} delay={i * 0.1}>
                <div
                  className="rounded-2xl border-2 overflow-hidden transition-all hover-glow"
                  style={{ borderColor: isOpen ? "#2ecc71" : "#e2e8f0" }}
                >
                  <button
                    className="w-full flex items-center gap-4 p-5 text-left"
                    onClick={() => toggle(item.id)}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: isOpen ? "#2ecc71" : "rgba(46,204,113,0.1)" }}
                    >
                      <Icon size={18} style={{ color: isOpen ? "#1a1a2e" : "#2ecc71" }} />
                    </div>
                    <span className="font-bold flex-1" style={{ color: "#1a1a2e" }}>
                      {item.naam}
                    </span>
                    <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                      <ChevronDown size={18} className="text-gray-400" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 grid grid-cols-2 gap-2">
                          {item.diensten.map((d) => (
                            <div key={d} className="flex items-center gap-2 text-sm text-gray-600">
                              <Check size={14} style={{ color: "#2ecc71" }} />
                              {d}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
