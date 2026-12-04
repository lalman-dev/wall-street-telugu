"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { TELEGRAM_URL, YOUTUBE_URL } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

type L = [string, string];

const MARQUEE: L[] = [
  ["Strategy", "స్ట్రాటజీ"],
  ["Discipline", "డిసిప్లిన్"],
  ["Risk Management", "రిస్క్ మేనేజ్‌మెంట్"],
  ["Patience", "ఓపిక"],
  ["Consistency", "కన్సిస్టెన్సీ"],
  ["Market Insights", "మార్కెట్ ఇన్‌సైట్స్"],
];

function PortraitFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="h-[72%] w-[55%] rounded-t-full border border-gold/20 bg-linear-to-b from-gold/10 to-transparent" />
    </div>
  );
}

const Check = () => (
  <svg
    width="12"
    height="10"
    viewBox="0 0 12 10"
    fill="none"
    aria-hidden
    className="shrink-0 text-gold"
  >
    <path d="M1 5l3.5 3.5L11 1.5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export default function Hero() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const te = lang === "te";

  const trust = [
    t("8,000+ community members", "8,000+ మంది కమ్యూనిటీ సభ్యులు"),
    t("Live during the New York session", "న్యూయార్క్ సెషన్‌లో లైవ్"),
    t("Every setup timestamped", "ప్రతి సెటప్ టైమ్‌స్టాంప్‌తో"),
  ];

  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-bg"
    >
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-glow absolute -right-[12%] -top-[15%] h-[85vh] w-[85vh] rounded-full bg-gold/[0.14] blur-[150px]" />
        <div className="absolute -bottom-[25%] -left-[15%] h-[70vh] w-[70vh] rounded-full bg-gold/[0.05] blur-[160px]" />
      </div>

      {/* Portrait */}
      <div className="absolute inset-y-0 right-0 w-full lg:right-[3%] lg:w-[58%]">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 45% at 58% 38%, rgba(198,161,91,0.26), transparent 70%)",
          }}
        />
        <div className="portrait-mask absolute inset-0">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.1 }}
            className="absolute inset-0 opacity-80 lg:opacity-100"
          >
            {imgFailed ? (
              <PortraitFallback />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                ref={(el) => {
                  if (el && el.complete && el.naturalWidth === 0)
                    setImgFailed(true);
                }}
                src="/images/trader-hero.webp"
                alt={t(
                  "Wall Street Telugu trader portrait",
                  "వాల్ స్ట్రీట్ తెలుగు ట్రేడర్ ఫోటో",
                )}
                fetchPriority="high"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-[62%_6%] lg:object-[50%_8%]"
              />
            )}
          </motion.div>
        </div>
      </div>

      {/* Legibility scrims */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-linear-to-t from-bg via-bg/85 to-transparent lg:hidden"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-linear-to-r from-bg via-bg/75 to-transparent lg:block"
      />

      {/* Content */}
      <div className="container-premium relative z-10 flex min-h-[100svh] flex-col justify-end pb-32 pt-32 lg:justify-center lg:pb-28">
        <motion.div
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="show"
          className="max-w-2xl"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-3 border border-gold/40 bg-bg/60 px-4 py-2 text-[0.66rem] tracking-[0.2em] text-champagne backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            {t(
              "LIVE TRADING · NEW YORK SESSION",
              "న్యూయార్క్ సెషన్‌లో లైవ్ ట్రేడింగ్",
            )}
          </motion.div>

          <motion.p
            variants={fadeUp}
            lang="te"
            className="mt-6 font-telugu text-xl leading-snug text-champagne sm:text-2xl"
          >
            వాల్ స్ట్రీట్ తెలుగు
          </motion.p>

          <h1
            className={`mt-3 font-display font-medium tracking-[-0.015em] text-ink ${
              te
                ? "text-[clamp(2.4rem,min(6.4vw,10vh),5.6rem)] leading-[1.28]"
                : "text-[clamp(3.1rem,min(8vw,12vh),7.5rem)] leading-[1.02]"
            }`}
          >
            <motion.span variants={fadeUp} className="block">
              {t("Trading isn’t gambling.", "ట్రేడింగ్ అంటే జూదం కాదు.")}
            </motion.span>
            <motion.span
              variants={fadeUp}
              className="text-shimmer block italic"
            >
              {t("It’s strategy.", "ఇది స్ట్రాటజీ.")}
            </motion.span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-[1rem] leading-8 text-ink/75"
          >
            {t(
              "Free live trading lessons in Telugu, during the New York session. No experience needed. Learn to trade with a plan, not a hunch.",
              "న్యూయార్క్ సెషన్‌లో తెలుగులో ఉచిత లైవ్ ట్రేడింగ్ పాఠాలు. అనుభవం అవసరం లేదు. ఊహతో కాకుండా ప్లాన్‌తో ట్రేడ్ చేయడం నేర్చుకోండి.",
            )}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine group relative inline-flex items-center gap-3 overflow-hidden bg-linear-to-b from-champagne to-gold px-8 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-bg transition-transform duration-500 hover:-translate-y-0.5"
            >
              {t("Join Free Telegram", "ఉచిత టెలిగ్రామ్‌లో చేరండి")}
              <svg
                width="16"
                height="10"
                viewBox="0 0 16 10"
                fill="none"
                aria-hidden
                className="transition-transform duration-500 group-hover:translate-x-1"
              >
                <path
                  d="M0 5h14M10 1l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </a>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-white/15 px-8 py-4 text-[0.7rem] uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:border-gold/60 hover:text-champagne"
            >
              <svg
                width="11"
                height="12"
                viewBox="0 0 11 12"
                fill="currentColor"
                aria-hidden
              >
                <path d="M0 0l11 6-11 6z" />
              </svg>
              {t("Watch Live Trading", "లైవ్ ట్రేడింగ్ చూడండి")}
            </a>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-4 text-xs text-muted">
            {t(
              "Free to join. Watch first, decide later.",
              "చేరడం ఉచితం. ముందు చూడండి, తర్వాత నిర్ణయించుకోండి.",
            )}
          </motion.p>

          <motion.ul
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs text-ink/70"
          >
            {trust.map((x) => (
              <li key={x} className="flex items-center gap-2">
                <Check />
                {x}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-line bg-bg/60 py-4 backdrop-blur-sm">
        <div className="marquee-track">
          {[0, 1].map((g) => (
            <div
              key={g}
              aria-hidden={g === 1}
              className="flex shrink-0 items-center"
            >
              {MARQUEE.map((w) => (
                <span key={w[0] + g} className="flex items-center">
                  <span className="px-8 text-[0.62rem] uppercase tracking-[0.4em] text-muted">
                    {t(w[0], w[1])}
                  </span>
                  <span className="text-[0.55rem] text-gold">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
