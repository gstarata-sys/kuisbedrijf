"use client";

import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { WHATSAPP_URL, TELEFOON } from "@/lib/constants";

const STATS = [
  { value: "187", label: "Google reviews" },
  { value: "< 24u", label: "Beschikbaar" },
  { value: "100%", label: "Verzekerd" },
  { value: "€0", label: "Offertekosten" },
];

export default function Hero() {
  return (
    <section
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: "#1a1a2e" }}
    >
      {/* Subtle grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      {/* Green accent line — top */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: "#2ecc71" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-8"
        >
          <span
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full"
            style={{ backgroundColor: "rgba(46,204,113,0.12)", color: "#2ecc71" }}
          >
            ✓ Gecertificeerd kuisbedrijf · Gent & Oost-Vlaanderen
          </span>
        </motion.div>

        {/* Main headline — asymmetric, large */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-end">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-black uppercase leading-[0.88] tracking-tight mb-8"
              style={{ fontSize: "clamp(4rem, 12vw, 10rem)", color: "#ffffff" }}
            >
              Proper.
              <br />
              Snel.
              <br />
              <span style={{ color: "#2ecc71", WebkitTextStroke: "0px" }}>
                Wipe.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg max-w-lg mb-10"
              style={{ color: "rgba(255,255,255,0.65)" }}
            >
              Professionele reiniging voor particulieren en bedrijven in Gent en
              Oost-Vlaanderen. Binnen 24u beschikbaar.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#contact" className="btn-primary btn-press">
                Offerte aanvragen
                <ArrowRight size={16} className="ml-2" />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-press">
                WhatsApp ons
              </a>
            </motion.div>
          </div>

          {/* Stats block */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
            className="hidden lg:grid grid-cols-2 gap-px mb-2"
            style={{
              backgroundColor: "rgba(255,255,255,0.06)",
              borderRadius: "1.25rem",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.08)",
              minWidth: 280,
            }}
          >
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center px-8 py-7"
                style={{ backgroundColor: "#1a1a2e" }}
              >
                <span
                  className="text-3xl font-black mb-1"
                  style={{ color: i % 2 === 0 ? "#2ecc71" : "#ffffff" }}
                >
                  {stat.value}
                </span>
                <span className="text-xs text-center" style={{ color: "rgba(255,255,255,0.45)" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Mobile stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.7 }}
          className="flex lg:hidden gap-6 mt-10 flex-wrap"
        >
          {STATS.map((stat, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="font-black text-xl" style={{ color: "#2ecc71" }}>
                {stat.value}
              </span>
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Diagonal separator */}
      <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden">
        <svg
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full"
          fill="#f8f9fa"
        >
          <path d="M0,64 L1440,0 L1440,64 Z" />
        </svg>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-20 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={24} style={{ color: "rgba(255,255,255,0.3)" }} />
      </motion.div>
    </section>
  );
}
