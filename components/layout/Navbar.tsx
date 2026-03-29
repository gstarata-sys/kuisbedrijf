"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Droplets } from "lucide-react";
import { BEDRIJF, TELEFOON_RAW, WHATSAPP_URL } from "@/lib/constants";
import UrgencyBanner from "./UrgencyBanner";

const navLinks = [
  { label: "Diensten", href: "#diensten" },
  { label: "Werkwijze", href: "#werkwijze" },
  { label: "Tarieven", href: "#tarieven" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <UrgencyBanner />
      <nav
        className="backdrop-blur-md border-b"
        style={{
          backgroundColor: "rgba(26,26,46,0.92)",
          borderColor: "rgba(255,255,255,0.08)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 font-black text-xl text-white">
              <Droplets size={22} style={{ color: "#2ecc71" }} />
              {BEDRIJF}
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/70 hover:text-[#2ecc71] text-sm font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a href="#contact" className="btn-primary btn-press text-sm px-5 py-2.5">
                Offerte aanvragen →
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div
            className="md:hidden border-t px-4 py-4 flex flex-col gap-4"
            style={{ borderColor: "rgba(255,255,255,0.08)" }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/80 text-sm font-medium py-1"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary btn-press">
              Offerte aanvragen →
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
