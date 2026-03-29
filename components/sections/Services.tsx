"use client";

import { useState } from "react";
import {
  Building2, UtensilsCrossed, Home, CloudRain, Droplets,
  Sparkles, Layers, HardHat, Factory, House, Phone,
} from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import ServiceModal from "./ServiceModal";
import { DIENSTEN, TELEFOON_RAW, type Dienst } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Building2, UtensilsCrossed, Home, CloudRain, Droplets,
  Sparkles, Layers, HardHat, Factory, House,
};

export default function Services() {
  const [selected, setSelected] = useState<Dienst | null>(null);

  return (
    <section id="diensten" className="pt-20 md:pt-28 pb-10" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="text-center mb-12">
          <div
            className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "rgba(46,204,113,0.12)", color: "#2ecc71" }}
          >
            Onze Diensten
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-3">Alles voor een vlekkeloos resultaat</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Van kantoorschoonmaak tot industriële reiniging — wij staan klaar voor elk project.
          </p>
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DIENSTEN.map((dienst, i) => {
            const Icon = iconMap[dienst.icon] ?? Building2;
            return (
              <FadeIn key={dienst.id} delay={i * 0.05}>
                <div
                  className="bg-white rounded-2xl p-6 flex flex-col h-full border-2 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover-glow"
                  style={{ borderColor: "transparent" }}
                  onClick={() => setSelected(dienst)}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 shrink-0"
                    style={{ backgroundColor: "rgba(46,204,113,0.12)" }}
                  >
                    <Icon size={22} style={{ color: "#2ecc71" }} />
                  </div>
                  <h3 className="font-bold text-base mb-1" style={{ color: "#1a1a2e" }}>
                    {dienst.titel}
                  </h3>
                  <div className="font-black text-sm mb-2" style={{ color: "#2ecc71" }}>
                    {dienst.prijs}
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">{dienst.beschrijving}</p>
                  <button
                    className="mt-4 text-sm font-semibold transition-colors"
                    style={{ color: "#2ecc71" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#27ae60")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#2ecc71")}
                  >
                    Meer info →
                  </button>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Spoed CTA */}
        <FadeIn className="mt-10">
          <div
            className="rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border"
            style={{
              backgroundColor: "rgba(46,204,113,0.06)",
              borderColor: "rgba(46,204,113,0.25)",
            }}
          >
            <div>
              <p className="font-bold text-lg" style={{ color: "#1a1a2e" }}>
                Spoed? Wij komen direct!
              </p>
              <p className="text-gray-500 text-sm">Binnen 24u beschikbaar in Gent en Oost-Vlaanderen.</p>
            </div>
            <a
              href={`tel:${TELEFOON_RAW}`}
              className="btn-press inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm shadow-md shrink-0 transition-colors"
              style={{ backgroundColor: "#2ecc71", color: "#1a1a2e" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#27ae60")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2ecc71")}
            >
              <Phone size={16} />
              Bel direct
            </a>
          </div>
        </FadeIn>
      </div>

      <ServiceModal dienst={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
