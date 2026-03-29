"use client";

import { Check, Info, Phone } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import { TARIEVEN, TELEFOON_RAW, VOORRIJKOSTEN } from "@/lib/constants";

export default function Pricing() {
  const getoond = TARIEVEN.filter((t) => t.naam !== "Onderhoudscontract");

  return (
    <section id="tarieven" className="pt-10 md:pt-14 pb-2" style={{ backgroundColor: "#1a1a2e" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-10">
          <div
            className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "rgba(46,204,113,0.15)", color: "#2ecc71" }}
          >
            Prijzen
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white">Transparante tarieven</h2>
          <p className="text-white/60 mt-2">Geen verborgen kosten — altijd gratis offerte vooraf.</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {getoond.map((tarief, i) => (
            <FadeIn key={tarief.naam} delay={i * 0.1}>
              <div
                className="rounded-2xl p-7 flex flex-col h-full relative"
                style={
                  tarief.featured
                    ? {
                        backgroundColor: "#ffffff",
                        boxShadow: "0 0 0 2px #2ecc71, 0 0 40px rgba(46,204,113,0.25)",
                      }
                    : {
                        backgroundColor: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }
                }
              >
                {tarief.badge && (
                  <span
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: "#f97316", color: "white" }}
                  >
                    {tarief.badge}
                  </span>
                )}
                <div
                  className="text-lg font-black mb-1"
                  style={{ color: tarief.featured ? "#1a1a2e" : "white" }}
                >
                  {tarief.naam}
                </div>
                <div
                  className="text-3xl font-black mb-1"
                  style={{ color: "#2ecc71" }}
                >
                  {tarief.prijs}
                </div>
                <div
                  className="text-sm mb-5"
                  style={{ color: tarief.featured ? "#6b7280" : "rgba(255,255,255,0.5)" }}
                >
                  {tarief.omschrijving}
                </div>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {tarief.kenmerken.map((k) => (
                    <li key={k} className="flex items-center gap-2 text-sm"
                      style={{ color: tarief.featured ? "#374151" : "rgba(255,255,255,0.75)" }}
                    >
                      <Check size={14} style={{ color: "#2ecc71" }} />
                      {k}
                    </li>
                  ))}
                </ul>
                <a
                  href={`tel:${TELEFOON_RAW}`}
                  className="btn-press w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-colors"
                  style={{ backgroundColor: "#2ecc71", color: "#1a1a2e" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#27ae60")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2ecc71")}
                >
                  <Phone size={14} />
                  Offerte aanvragen
                </a>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-6 flex items-center justify-center gap-2 text-white/50 text-sm">
          <Info size={14} />
          <span>Voorrijkosten: {VOORRIJKOSTEN} — gratis offerte ter plaatse.</span>
        </FadeIn>
      </div>
    </section>
  );
}
