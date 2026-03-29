import Link from "next/link";
import { Droplets, Phone, Mail, MapPin } from "lucide-react";
import { BEDRIJF, TELEFOON, EMAIL } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Diensten", href: "#diensten" },
  { label: "Werkwijze", href: "#werkwijze" },
  { label: "Tarieven", href: "#tarieven" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
  { label: "Realisaties", href: "/realisaties" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#1a1a2e" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Logo + tagline */}
          <div>
            <div className="flex items-center gap-2 font-black text-xl text-white mb-3">
              <Droplets size={20} style={{ color: "#2ecc71" }} />
              {BEDRIJF}
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-2">
              Professionele reiniging in Gent & Oost-Vlaanderen
            </p>
            <p className="text-white/40 text-xs">
              Voor particulieren, bedrijven en industrie.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Navigatie</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <div className="space-y-3">
              <a href={`tel:${TELEFOON}`} className="flex items-center gap-2 text-white/60 text-sm hover:text-white transition-colors">
                <Phone size={14} style={{ color: "#2ecc71" }} />
                {TELEFOON}
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-white/60 text-sm hover:text-white transition-colors">
                <Mail size={14} style={{ color: "#2ecc71" }} />
                {EMAIL}
              </a>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <MapPin size={14} style={{ color: "#2ecc71" }} />
                Gent, Oost-Vlaanderen
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-6 text-xs"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <span className="text-white/40">
            © {new Date().getFullYear()} {BEDRIJF}. Alle rechten voorbehouden.
          </span>
          <span className="text-white/40">
            Gemaakt met ❤️ voor Wipe
          </span>
        </div>
      </div>
    </footer>
  );
}
