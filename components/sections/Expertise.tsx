"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

const CATEGORIES = [
  {
    id: "exterieur",
    label: "Exterieur",
    nummer: "01",
    omschrijving: "Reinig de buitenkant van uw pand van onder tot boven.",
    diensten: [
      { naam: "Gevelreiniging", detail: "Bakstenen, beton, natuursteen — graffiti & algen verwijderd." },
      { naam: "Dakreiniging", detail: "Mos & algen weg, dakgoten gereinigd, anti-mosbehandeling inbegrepen." },
      { naam: "Opritreiniging", detail: "Hogedruk tot 200 bar — opritten, terrassen & parkings." },
    ],
  },
  {
    id: "interieur",
    label: "Interieur",
    nummer: "02",
    omschrijving: "Grondige reiniging van uw leef- en werkruimtes.",
    diensten: [
      { naam: "Particuliere woningreiniging", detail: "Eenmalig of periodiek — keuken, bad, slaapkamers, ramen." },
      { naam: "Tapijt- & vloerreiniging", detail: "Professionele dieptereiniging — vlekken & geuren weg." },
      { naam: "Ramenreiniging", detail: "Binnen & buiten, alle hoogtes, kozijnen inbegrepen." },
    ],
  },
  {
    id: "professioneel",
    label: "Professioneel",
    nummer: "03",
    omschrijving: "Gespecialiseerde reiniging voor bedrijven, horeca en industrie.",
    diensten: [
      { naam: "Kantoor- & bedrijfsreiniging", detail: "Dagelijks of periodiek onderhoud, eigen materiaal." },
      { naam: "Horeca reiniging", detail: "HACCP-conform — keuken, zalen, sanitair, vetafscheiders." },
      { naam: "Industriële reiniging", detail: "Fabrieken, magazijnen & machines conform veiligheidsnormen." },
      { naam: "Na-werf reiniging", detail: "Perfect proper na bouw- of renovatiewerken." },
    ],
  },
];

export default function Expertise() {
  const [open, setOpen] = useState<string>("exterieur");

  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: "#ffffff" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <div
                className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-4"
                style={{ backgroundColor: "rgba(46,204,113,0.1)", color: "#2ecc71" }}
              >
                Expertise
              </div>
              <h2
                className="text-3xl md:text-5xl font-black leading-tight"
                style={{ color: "#1a1a2e" }}
              >
                Wat wij doen
              </h2>
            </div>
            <p className="text-gray-500 max-w-xs text-sm">
              Van buiten naar binnen — voor particulieren en professionals.
            </p>
          </div>
        </FadeIn>

        <div className="divide-y" style={{ borderColor: "rgba(26,26,46,0.1)" }}>
          {CATEGORIES.map((cat) => {
            const isOpen = open === cat.id;
            return (
              <div key={cat.id}>
                <button
                  onClick={() => setOpen(isOpen ? "" : cat.id)}
                  className="w-full flex items-center justify-between py-6 md:py-8 text-left group"
                >
                  <div className="flex items-center gap-6 md:gap-10">
                    <span
                      className="text-xs font-bold tabular-nums hidden sm:block"
                      style={{ color: isOpen ? "#2ecc71" : "rgba(26,26,46,0.3)" }}
                    >
                      {cat.nummer}
                    </span>
                    <span
                      className="text-2xl md:text-4xl font-black uppercase tracking-tight transition-colors duration-200"
                      style={{ color: isOpen ? "#2ecc71" : "#1a1a2e" }}
                    >
                      {cat.label}
                    </span>
                    {!isOpen && (
                      <span className="hidden md:block text-sm text-gray-400 font-normal normal-case tracking-normal">
                        {cat.omschrijving}
                      </span>
                    )}
                  </div>
                  <div
                    className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200"
                    style={{
                      backgroundColor: isOpen ? "#2ecc71" : "rgba(26,26,46,0.06)",
                      color: isOpen ? "#1a1a2e" : "#1a1a2e",
                    }}
                  >
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-0 sm:pl-16 md:pl-24">
                        <p className="text-gray-500 mb-6 md:hidden text-sm">{cat.omschrijving}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {cat.diensten.map((d) => (
                            <div
                              key={d.naam}
                              className="rounded-xl p-5"
                              style={{
                                backgroundColor: "#f8f9fa",
                                border: "1px solid rgba(26,26,46,0.06)",
                              }}
                            >
                              <div
                                className="font-bold text-sm mb-1"
                                style={{ color: "#1a1a2e" }}
                              >
                                {d.naam}
                              </div>
                              <div className="text-sm text-gray-500">{d.detail}</div>
                            </div>
                          ))}
                        </div>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-2 mt-6 text-sm font-semibold"
                          style={{ color: "#2ecc71" }}
                        >
                          Offerte aanvragen voor {cat.label.toLowerCase()} →
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
