import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

const FOTOS = [
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", locatie: "Gent" },
  { src: "https://images.unsplash.com/photo-1527515545081-5db817172677?w=400&q=80", locatie: "Aalst" },
  { src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80", locatie: "Merelbeke" },
  { src: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&q=80", locatie: "Wetteren" },
  { src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=80", locatie: "Sint-Niklaas" },
  { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80", locatie: "Dendermonde" },
  { src: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=400&q=80", locatie: "Lochristi" },
  { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80", locatie: "Destelbergen" },
];

const allFotos = [...FOTOS, ...FOTOS];

export default function Realisaties() {
  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <div
            className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "rgba(46,204,113,0.12)", color: "#2ecc71" }}
          >
            Realisaties
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-3">Ons werk spreekt voor zich</h2>
          <p className="text-gray-500">Een greep uit onze recente opdrachten in Gent en omgeving.</p>
        </FadeIn>
      </div>

      {/* Marquee strip */}
      <div className="overflow-hidden">
        <div className="flex animate-marquee-slow">
          {allFotos.map((foto, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden shrink-0 mx-3"
              style={{ width: "288px", height: "224px" }}
            >
              <Image src={foto.src} alt={`Realisatie in ${foto.locatie}`} fill className="object-cover" />
              <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-white"
                style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
              >
                <MapPin size={11} />
                {foto.locatie}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-8">
        <Link
          href="/realisaties"
          className="font-semibold transition-colors"
          style={{ color: "#2ecc71" }}
        >
          Bekijk alle realisaties →
        </Link>
      </div>
    </section>
  );
}
