"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { FORMSPREE_ID } from "@/lib/constants";

const DIENSTEN_OPTIES = [
  { value: "kantoor", label: "Kantoor" },
  { value: "horeca", label: "Horeca" },
  { value: "gevel", label: "Gevel" },
  { value: "dak", label: "Dak" },
  { value: "oprit", label: "Oprit" },
  { value: "ramen", label: "Ramen" },
  { value: "tapijt", label: "Tapijt & vloer" },
  { value: "werf", label: "Na-werf" },
  { value: "industrie", label: "Industrieel" },
  { value: "woning", label: "Woning" },
  { value: "andere", label: "Andere" },
];

const PLANNING_OPTIES = [
  "Zo snel mogelijk",
  "Deze week",
  "Deze maand",
  "Specifieke datum",
];

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [naam, setNaam] = useState("");
  const [telefoon, setTelefoon] = useState("");
  const [email, setEmail] = useState("");
  const [diensten, setDiensten] = useState<string[]>([]);
  const [planning, setPlanning] = useState("");
  const [datum, setDatum] = useState("");
  const [bericht, setBericht] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const toggleDienst = (val: string) => {
    setDiensten((prev) =>
      prev.includes(val) ? prev.filter((d) => d !== val) : [...prev, val]
    );
  };

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const endpoint = FORMSPREE_ID
      ? `https://formspree.io/f/${FORMSPREE_ID}`
      : "https://formspree.io/f/placeholder";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          naam, telefoon, email,
          diensten: diensten.join(", "),
          planning: planning === "Specifieke datum" ? datum : planning,
          bericht,
        }),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4 min-h-64">
        <CheckCircle size={40} style={{ color: "#2ecc71" }} />
        <h3 className="text-xl font-black" style={{ color: "#1a1a2e" }}>Aanvraag ontvangen!</h3>
        <p className="text-gray-500 text-sm">
          Wij nemen zo snel mogelijk contact met u op.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 space-y-5">
      {status === "error" && (
        <div className="flex items-center gap-2 p-3 rounded-xl text-sm text-red-700 bg-red-50">
          <AlertCircle size={15} />
          Er is iets misgegaan. Probeer het opnieuw of bel ons.
        </div>
      )}

      {/* Naam + Telefoon */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Naam *</label>
          <input
            required
            value={naam}
            onChange={(e) => setNaam(e.target.value)}
            placeholder="Uw naam"
            className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
            style={{ borderColor: "#e2e8f0" }}
            onFocus={(e) => (e.target.style.borderColor = "#2ecc71")}
            onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Telefoon *</label>
          <input
            required
            type="tel"
            value={telefoon}
            onChange={(e) => setTelefoon(e.target.value)}
            placeholder="+32 ..."
            className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
            style={{ borderColor: "#e2e8f0" }}
            onFocus={(e) => (e.target.style.borderColor = "#2ecc71")}
            onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">E-mail</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="uw@email.be"
          className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
          style={{ borderColor: "#e2e8f0" }}
          onFocus={(e) => (e.target.style.borderColor = "#2ecc71")}
          onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
        />
      </div>

      {/* Diensten */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-2">Dienst(en) *</label>
        <div className="flex flex-wrap gap-2">
          {DIENSTEN_OPTIES.map((d) => {
            const active = diensten.includes(d.value);
            return (
              <button
                key={d.value}
                type="button"
                onClick={() => toggleDienst(d.value)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all"
                style={{
                  backgroundColor: active ? "#2ecc71" : "transparent",
                  borderColor: active ? "#2ecc71" : "#e2e8f0",
                  color: active ? "#1a1a2e" : "#6b7280",
                }}
              >
                {d.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Planning */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-2">Wanneer?</label>
        <div className="flex flex-wrap gap-2">
          {PLANNING_OPTIES.map((opt) => {
            const active = planning === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setPlanning(opt)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all"
                style={{
                  backgroundColor: active ? "#2ecc71" : "transparent",
                  borderColor: active ? "#2ecc71" : "#e2e8f0",
                  color: active ? "#1a1a2e" : "#6b7280",
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {planning === "Specifieke datum" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden mt-3"
            >
              <input
                type="date"
                min={today}
                value={datum}
                onChange={(e) => setDatum(e.target.value)}
                className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none"
                style={{ borderColor: "#e2e8f0" }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bericht */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Bijkomende info</label>
        <textarea
          rows={3}
          value={bericht}
          onChange={(e) => setBericht(e.target.value)}
          placeholder="Beschrijf kort uw situatie..."
          className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none resize-none transition-all"
          style={{ borderColor: "#e2e8f0" }}
          onFocus={(e) => (e.target.style.borderColor = "#2ecc71")}
          onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-press w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm shadow-md transition-colors disabled:opacity-60"
        style={{ backgroundColor: "#2ecc71", color: "#1a1a2e" }}
      >
        {status === "loading" ? (
          "Verzenden..."
        ) : (
          <>
            <Send size={15} />
            Verstuur aanvraag
          </>
        )}
      </button>
    </form>
  );
}
