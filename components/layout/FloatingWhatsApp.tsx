"use client";

import { motion } from "framer-motion";
import { waLink } from "@/lib/site";
import { useLang } from "@/lib/i18n";

export default function FloatingWhatsApp() {
  const { t } = useLang();
  return (
    <motion.a
      href={waLink(
        t(
          "Hi, I found you through the website and have a question.",
          "హాయ్, వెబ్‌సైట్ ద్వారా మీ గురించి తెలిసింది. నాకు ఒక ప్రశ్న ఉంది.",
        ),
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("Connect on WhatsApp", "WhatsApp లో మాట్లాడండి")}
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.8, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 flex items-center gap-3 md:bottom-8 md:right-8"
    >
      <span className="pointer-events-none hidden translate-x-2 border border-line bg-bg/90 px-4 py-2.5 text-[0.62rem] tracking-[0.25em] text-ink opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        {t("CONNECT ON WHATSAPP", "WhatsApp లో మాట్లాడండి")}
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-linear-to-b from-champagne to-gold text-bg shadow-[0_10px_40px_-10px_rgba(198,161,91,0.6)] transition-transform duration-500 group-hover:scale-110">
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-full bg-gold/40 [animation-duration:2.8s]"
        />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="relative h-7 w-7"
          aria-hidden
        >
          <path
            d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 8.6c-.3.6-.2 1.5.5 2.6 1 1.6 2.4 2.7 3.9 3.1.7.2 1.4 0 1.7-.5l.2-.6-1.7-.9-.7.6c-.9-.4-1.7-1.2-2.1-2.1l.6-.7-.8-1.7z"
            fill="currentColor"
          />
        </svg>
      </span>
    </motion.a>
  );
}
