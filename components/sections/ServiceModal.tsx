"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Check, Phone } from "lucide-react";
import type { Dienst } from "@/lib/constants";
import { TELEFOON_RAW, TELEFOON } from "@/lib/constants";

interface Props {
  dienst: Dienst | null;
  onClose: () => void;
}

export default function ServiceModal({ dienst, onClose }: Props) {
  return (
    <AnimatePresence>
      {dienst && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Sluiten"
            >
              <X size={18} style={{ color: "#1a1a2e" }} />
            </button>

            <div className="mb-1 text-xs font-semibold uppercase tracking-wider" style={{ color: "#2ecc71" }}>
              Dienst
            </div>
            <h3 className="text-2xl font-black mb-1" style={{ color: "#1a1a2e" }}>
              {dienst.titel}
            </h3>
            <div className="text-lg font-black mb-4" style={{ color: "#2ecc71" }}>
              {dienst.prijs}
            </div>

            <p className="text-gray-600 mb-5 leading-relaxed">{dienst.popup.intro}</p>

            <ul className="space-y-2.5 mb-7">
              {dienst.popup.punten.map((punt, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                  <Check size={16} className="mt-0.5 shrink-0" style={{ color: "#2ecc71" }} />
                  {punt}
                </li>
              ))}
            </ul>

            <a
              href={`tel:${TELEFOON_RAW}`}
              className="btn-press w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-base shadow-lg transition-colors"
              style={{ backgroundColor: "#2ecc71", color: "#1a1a2e" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#27ae60")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2ecc71")}
            >
              <Phone size={16} />
              {dienst.popup.cta}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
