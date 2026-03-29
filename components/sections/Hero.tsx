"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";
import { WHATSAPP_URL, TELEFOON } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1920&q=80"
          alt="Professionele reiniging"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(26,26,46,0.72)" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
                style={{ backgroundColor: "#2ecc71", color: "#1a1a2e" }}
              >
                ✓ Gecertificeerd kuisbedrijf
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-6xl md:text-7xl lg:text-8xl font-black uppercase leading-tight text-white mb-6"
            >
              PROPER.
              <br />
              SNEL.
              <br />
              <span style={{ color: "#2ecc71" }}>ALTIJD BESCHIKBAAR.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-lg text-white/80 mb-8 max-w-lg"
            >
              Professionele reiniging voor particulieren en bedrijven in Gent en omgeving.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <a
                href="#contact"
                className="btn-press inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-semibold text-base shadow-lg transition-colors"
                style={{ backgroundColor: "#2ecc71", color: "#1a1a2e" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#27ae60")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2ecc71")}
              >
                Offerte aanvragen
              </a>
              <a
                href="#diensten"
                className="btn-press inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-semibold text-base border-2 text-white transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.4)" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#2ecc71")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)")}
              >
                Bekijk diensten →
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="flex flex-wrap gap-4 text-white/70 text-sm"
            >
              <span>✓ Gratis offerte</span>
              <span>·</span>
              <span>✓ Milieuvriendelijk</span>
              <span>·</span>
              <span>✓ Verzekerd</span>
            </motion.div>
          </div>

          {/* Right — foto kaart */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl w-[320px] h-[420px]">
                <Image
                  src="https://images.unsplash.com/photo-1527515545081-5db817172677?w=600&q=80"
                  alt="Wipe reiniger aan het werk"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Reviews badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <div>
                  <div className="font-bold text-sm" style={{ color: "#1a1a2e" }}>4.8/5</div>
                  <div className="text-xs text-gray-500">187 Google reviews</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={28} className="text-white/50" />
      </motion.div>
    </section>
  );
}
