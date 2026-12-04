"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TELEGRAM_URL } from "@/lib/site";
import { NAV } from "@/lib/nav";
import { useLang } from "@/lib/i18n";
import LanguageToggle from "@/components/ui/LanguageToggle";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const joinLabel = t("Join Telegram", "టెలిగ్రామ్‌లో చేరండి");

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,padding] duration-500 ${
          scrolled || open
            ? "border-line bg-bg/75 py-3 backdrop-blur-xl"
            : "border-transparent py-6"
        }`}
      >
        <nav
          aria-label="Primary"
          className="container-premium flex items-center justify-between gap-3"
        >
          <a
            href="#home"
            className="flex min-w-0 items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center border border-gold/50 font-display text-base text-champagne">
              W
            </span>
            <span className="text-[0.6rem] font-medium tracking-[0.18em] text-ink max-[359px]:hidden sm:text-[0.68rem] sm:tracking-[0.34em]">
              WALL STREET <span className="text-gold">TELUGU</span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 xl:flex">
            {NAV.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative py-2 text-[0.7rem] uppercase tracking-[0.22em] text-muted transition-colors duration-300 hover:text-ink"
                >
                  {t(l.en, l.te)}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <LanguageToggle compact />
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden border border-gold/40 px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.22em] text-champagne transition-colors duration-300 hover:bg-gold hover:text-bg xl:inline-block"
            >
              {joinLabel}
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative h-10 w-10 xl:hidden"
            >
              <span
                className={`absolute left-2 right-2 h-px bg-ink transition-all duration-500 ${
                  open ? "top-1/2 rotate-45" : "top-[40%]"
                }`}
              />
              <span
                className={`absolute left-2 right-2 h-px bg-ink transition-all duration-500 ${
                  open ? "top-1/2 -rotate-45" : "top-[62%]"
                }`}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 flex flex-col justify-center overflow-hidden bg-bg/95 px-[var(--page-padding)] backdrop-blur-2xl xl:hidden"
          >
            <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-gold/15 blur-[110px]" />
            <ul className="relative space-y-2">
              {NAV.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    ease: EASE,
                    delay: 0.1 + i * 0.07,
                  }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 font-display text-4xl text-ink transition-colors hover:text-champagne"
                  >
                    {t(l.en, l.te)}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="relative mt-10 inline-block self-start bg-gold px-7 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-bg"
            >
              {joinLabel}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
