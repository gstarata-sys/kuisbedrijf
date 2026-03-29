"use client";

import { Phone, MessageCircle, Mail } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import ContactForm from "./ContactForm";
import { TELEFOON, TELEFOON_RAW, WHATSAPP_URL, EMAIL } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <div
            className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "rgba(46,204,113,0.12)", color: "#2ecc71" }}
          >
            Contact
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-3">Neem contact op</h2>
          <p className="text-gray-500">Gratis offerte binnen 24u — geen verplichtingen.</p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Direct contact */}
          <FadeIn direction="left">
            <div className="rounded-2xl p-6 h-full" style={{ backgroundColor: "#1a1a2e" }}>
              <h3 className="text-lg font-bold mb-6" style={{ color: "#2ecc71" }}>
                Direct contact
              </h3>
              <div className="space-y-3">
                <a
                  href={`tel:${TELEFOON_RAW}`}
                  className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-colors"
                  style={{ backgroundColor: "rgba(255,255,255,0.07)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.12)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.07)")}
                >
                  <Phone size={18} style={{ color: "#2ecc71" }} />
                  <div>
                    <div className="text-white font-semibold text-sm">Bellen</div>
                    <div className="text-white/50 text-xs">{TELEFOON}</div>
                  </div>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-colors"
                  style={{ backgroundColor: "rgba(255,255,255,0.07)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.12)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.07)")}
                >
                  <MessageCircle size={18} style={{ color: "#2ecc71" }} />
                  <div>
                    <div className="text-white font-semibold text-sm">WhatsApp</div>
                    <div className="text-white/50 text-xs">Stuur een bericht</div>
                  </div>
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-colors"
                  style={{ backgroundColor: "rgba(255,255,255,0.07)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.12)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.07)")}
                >
                  <Mail size={18} style={{ color: "#2ecc71" }} />
                  <div>
                    <div className="text-white font-semibold text-sm">E-mail</div>
                    <div className="text-white/50 text-xs">{EMAIL}</div>
                  </div>
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Formulier */}
          <FadeIn direction="right">
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
