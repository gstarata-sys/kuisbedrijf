import { Phone, Clock, Zap, MapPin, Tag } from "lucide-react";
import { TELEFOON } from "@/lib/constants";

const items = [
  { icon: Phone, tekst: TELEFOON },
  { icon: Clock, tekst: "24/7 Beschikbaar" },
  { icon: Zap, tekst: "Spoedservice" },
  { icon: MapPin, tekst: "Oost-Vlaanderen" },
  { icon: Tag, tekst: "Gratis offerte" },
];

const allItems = [...items, ...items, ...items, ...items];

export default function UrgencyBanner() {
  return (
    <div
      style={{ backgroundColor: "#1a1a2e" }}
      className="overflow-hidden py-2"
      aria-hidden="true"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {allItems.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 mx-6 text-white text-sm font-medium shrink-0">
            <item.icon size={14} style={{ color: "#2ecc71" }} />
            {item.tekst}
            <span className="ml-6 w-1 h-1 rounded-full bg-white/40" />
          </span>
        ))}
      </div>
    </div>
  );
}
