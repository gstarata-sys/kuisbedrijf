import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Realisaties | Wipe",
  description: "Bekijk onze realisaties in Gent en Oost-Vlaanderen.",
};

const FOTOS = [
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", locatie: "Gent" },
  { src: "https://images.unsplash.com/photo-1527515545081-5db817172677?w=600&q=80", locatie: "Aalst" },
  { src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80", locatie: "Merelbeke" },
  { src: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&q=80", locatie: "Wetteren" },
  { src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80", locatie: "Sint-Niklaas" },
  { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80", locatie: "Dendermonde" },
  { src: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&q=80", locatie: "Lochristi" },
  { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80", locatie: "Destelbergen" },
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", locatie: "Gent" },
  { src: "https://images.unsplash.com/photo-1527515545081-5db817172677?w=600&q=80", locatie: "Melle" },
  { src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80", locatie: "Gavere" },
  { src: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&q=80", locatie: "Zottegem" },
];

export default function RealisatiesPage() {
  return (
    <main className="min-h-screen py-16" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold mb-8 transition-colors"
          style={{ color: "#2ecc71" }}
        >
          <ArrowLeft size={16} />
          Terug naar home
        </Link>

        <div className="mb-10">
          <h1 className="text-4xl font-black mb-2" style={{ color: "#1a1a2e" }}>
            Onze realisaties
          </h1>
          <p className="text-gray-500">Een overzicht van onze recente opdrachten in Gent en Oost-Vlaanderen.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {FOTOS.map((foto, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden h-64"
            >
              <Image
                src={foto.src}
                alt={`Realisatie in ${foto.locatie}`}
                fill
                className="object-cover"
              />
              <div
                className="absolute bottom-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-white"
                style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
              >
                <MapPin size={11} />
                {foto.locatie}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
