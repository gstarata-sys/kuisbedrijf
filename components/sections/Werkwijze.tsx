"use client";

import FadeIn from "@/components/animations/FadeIn";

const STAPPEN = [
  { nr: "01", titel: "Contact opnemen", tekst: "Bel, WhatsApp of vul het formulier in." },
  { nr: "02", titel: "Gratis inspectie", tekst: "Wij komen ter plaatse en maken een offerte op maat." },
  { nr: "03", titel: "Offerte & akkoord", tekst: "Transparante prijs, geen verborgen kosten." },
  { nr: "04", titel: "Professionele reiniging", tekst: "Ons team voert het werk vakkundig uit." },
  { nr: "05", titel: "Nazorg & garantie", tekst: "Tevredenheidsgarantie — niet tevreden? Wij komen terug." },
];

const STATS = [
  { waarde: "48u", label: "Gemiddelde responstijd" },
  { waarde: "24/7", label: "Beschikbaar" },
  { waarde: "100%", label: "Tevredenheidsgarantie" },
];

export default function Werkwijze() {
  return (
    <section id="werkwijze" className="py-20 md:py-28" style={{ backgroundColor: "#1a1a2e" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-14">
          <div
            className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "rgba(46,204,113,0.15)", color: "#2ecc71" }}
          >
            Hoe Werkt Het
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Van aanvraag tot vlekkeloos resultaat
          </h2>
        </FadeIn>

        {/* Stappen */}
        <div className="relative grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4">
          {/* Verbindingslijn desktop */}
          <div
            className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px"
            style={{ backgroundColor: "rgba(46,204,113,0.25)" }}
          />

          {STAPPEN.map((stap, i) => (
            <FadeIn key={stap.nr} delay={i * 0.1}>
              <div className="flex flex-col items-center text-center relative">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-black mb-4 z-10 border-2"
                  style={{
                    backgroundColor: "#1a1a2e",
                    borderColor: "#2ecc71",
                    color: "#2ecc71",
                  }}
                >
                  {stap.nr}
                </div>
                <h3 className="font-bold text-white mb-2 text-sm">{stap.titel}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{stap.tekst}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Stats banner */}
        <FadeIn className="mt-14">
          <div className="bg-white rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {STATS.map((s, i) => (
              <div key={i}>
                <div className="text-3xl font-black mb-1" style={{ color: "#2ecc71" }}>
                  {s.waarde}
                </div>
                <div className="text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn className="mt-8 text-center">
          <a
            href="#contact"
            className="btn-press inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base shadow-lg transition-colors"
            style={{ backgroundColor: "#2ecc71", color: "#1a1a2e" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#27ae60")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2ecc71")}
          >
            Vraag gratis offerte aan
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
