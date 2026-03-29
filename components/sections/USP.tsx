import { Zap, Leaf, Shield, Star } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

const USP_ITEMS = [
  {
    icon: Zap,
    titel: "Snelle interventie",
    tekst: "Binnen 24u beschikbaar voor spoedopdrachten in Gent en omgeving.",
  },
  {
    icon: Leaf,
    titel: "Milieuvriendelijk",
    tekst: "Ecologische producten, veilig voor gezin, huisdieren en milieu.",
  },
  {
    icon: Shield,
    titel: "Volledig verzekerd",
    tekst: "Wij zijn verzekerd voor alle schade tijdens onze werkzaamheden.",
  },
  {
    icon: Star,
    titel: "Tevredenheidsgarantie",
    tekst: "Niet tevreden? Wij komen gratis terug en lossen het op.",
  },
];

export default function USP() {
  return (
    <section className="pt-2 pb-20 md:pb-28" style={{ backgroundColor: "#1a1a2e" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-10">
          <div
            className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "rgba(46,204,113,0.15)", color: "#2ecc71" }}
          >
            Waarom Wipe
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Waarom klanten ons kiezen
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {USP_ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.titel} delay={i * 0.1}>
                <div
                  className="rounded-2xl p-6 border hover-glow-dark transition-all duration-200 hover:-translate-y-1"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.05)",
                    borderColor: "rgba(255,255,255,0.1)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: "rgba(46,204,113,0.12)" }}
                  >
                    <Icon size={18} style={{ color: "#2ecc71" }} />
                  </div>
                  <h3 className="font-bold text-white mb-2">{item.titel}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{item.tekst}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
