import { MapPin } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import { WERKGEBIED_STEDEN } from "@/lib/constants";

export default function ServiceArea() {
  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Links */}
          <FadeIn direction="left">
            <div
              className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-4"
              style={{ backgroundColor: "rgba(46,204,113,0.12)", color: "#2ecc71" }}
            >
              Werkgebied
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: "#1a1a2e" }}>
              Actief in Gent &<br />Oost-Vlaanderen
            </h2>
            <p className="text-gray-500 mb-6 text-sm">
              Gemiddeld binnen 24u beschikbaar in heel Oost-Vlaanderen.
            </p>

            {/* Info box */}
            <div
              className="rounded-xl p-4 mb-8 flex items-start gap-3"
              style={{
                backgroundColor: "rgba(46,204,113,0.08)",
                border: "1px solid rgba(46,204,113,0.25)",
              }}
            >
              <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: "#2ecc71" }} />
              <p className="text-sm text-gray-600">
                <strong>Buiten Oost-Vlaanderen:</strong> €0,40/km kilometervergoeding van toepassing.
              </p>
            </div>

            {/* Steden als pill-tags */}
            <div className="flex flex-wrap gap-2">
              {WERKGEBIED_STEDEN.map((stad) => (
                <span
                  key={stad}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(26,26,46,0.1)",
                    color: "#1a1a2e",
                  }}
                >
                  <MapPin size={11} style={{ color: "#2ecc71" }} />
                  {stad}
                </span>
              ))}
            </div>
          </FadeIn>

          {/* Rechts — Google Maps */}
          <FadeIn direction="right">
            <div className="rounded-2xl overflow-hidden shadow-lg" style={{ height: "400px" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d80427.75393893247!2d3.6426!3d51.0543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c370e2db9b5587%3A0x53e1b5e9d4e5a7e0!2sGent!5e0!3m2!1snl!2sbe!4v1710000000000!5m2!1snl!2sbe"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Werkgebied Wipe — Gent & Oost-Vlaanderen"
                sandbox="allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
