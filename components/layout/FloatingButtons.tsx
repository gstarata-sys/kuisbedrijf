"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Mail, Phone, ArrowUp } from "lucide-react";
import { WHATSAPP_URL, EMAIL, TELEFOON_RAW } from "@/lib/constants";

export default function FloatingButtons() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed right-4 bottom-6 z-50 flex flex-col gap-2"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="w-11 h-11 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110"
            style={{ backgroundColor: "#25D366" }}
          >
            <MessageCircle size={20} color="white" />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            aria-label="E-mail"
            className="w-11 h-11 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110"
            style={{ backgroundColor: "#2ecc71" }}
          >
            <Mail size={20} color="white" />
          </a>
          <a
            href={`tel:${TELEFOON_RAW}`}
            aria-label="Bellen"
            className="w-11 h-11 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110"
            style={{ backgroundColor: "#1a1a2e" }}
          >
            <Phone size={20} color="white" />
          </a>
          <div className="h-2" />
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Terug naar boven"
            className="w-11 h-11 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110"
            style={{ backgroundColor: "#1a1a2e" }}
          >
            <ArrowUp size={20} color="white" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
