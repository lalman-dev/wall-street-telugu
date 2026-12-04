"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TELEGRAM_URL } from "@/lib/site";
import { useLang } from "@/lib/i18n";

export default function StickyJoin() {
  const { t } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-4 right-24 z-40 bg-linear-to-b from-champagne to-gold px-5 py-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-bg md:hidden"
        >
          {t("Join Free Telegram", "ఉచిత టెలిగ్రామ్‌లో చేరండి")}
        </motion.a>
      )}
    </AnimatePresence>
  );
}
