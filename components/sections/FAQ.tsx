"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import { FAQ_ITEMS } from "@/lib/constants";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <div
            className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "rgba(46,204,113,0.12)", color: "#2ecc71" }}
          >
            Vragen
          </div>
          <h2 className="text-3xl md:text-4xl font-black">Veelgestelde vragen</h2>
        </FadeIn>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <FadeIn key={i} delay={i * 0.05}>
                <div
                  className="rounded-2xl border card-shadow hover-glow overflow-hidden transition-all"
                  style={{ borderColor: isOpen ? "#2ecc71" : "#e2e8f0" }}
                >
                  <button
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                  >
                    <span
                      className="font-semibold text-sm md:text-base"
                      style={{ color: isOpen ? "#2ecc71" : "#1a1a2e" }}
                    >
                      {item.vraag}
                    </span>
                    {isOpen ? (
                      <Minus size={16} className="shrink-0" style={{ color: "#2ecc71" }} />
                    ) : (
                      <Plus size={16} className="shrink-0 text-gray-400" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">
                          {item.antwoord}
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
