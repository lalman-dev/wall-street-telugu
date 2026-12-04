"use client";

import { motion } from "framer-motion";
import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";
import { INSTAGRAM_URL, TELEGRAM_URL, YOUTUBE_URL } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type L = [string, string];

const PLATFORMS: {
  name: string;
  handle: L;
  text: L;
  cta: L;
  href: string;
  live: boolean;
  d: string;
}[] = [
  {
    name: "YouTube",
    handle: ["@wallstreet_telugu1", "@wallstreet_telugu1"],
    text: [
      "Live trading sessions and educational videos.",
      "లైవ్ ట్రేడింగ్ సెషన్స్, ఎడ్యుకేషనల్ వీడియోలు.",
    ],
    cta: ["Watch Live Trading", "లైవ్ ట్రేడింగ్ చూడండి"],
    href: YOUTUBE_URL,
    live: true,
    d: "M6 14a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z M20 18l10 6-10 6z",
  },
  {
    name: "Telegram",
    handle: ["Free community + VIP group", "ఉచిత కమ్యూనిటీ + VIP గ్రూప్"],
    text: [
      "Market updates, discussions and live sessions in the free community, with a VIP group for premium setups.",
      "ఉచిత కమ్యూనిటీలో మార్కెట్ అప్‌డేట్స్, చర్చలు, లైవ్ సెషన్స్; ప్రీమియం సెటప్స్ కోసం VIP గ్రూప్.",
    ],
    cta: ["Join Free Telegram", "ఉచిత టెలిగ్రామ్‌లో చేరండి"],
    href: TELEGRAM_URL,
    live: false,
    d: "M42 8L6 22l10 4 3 12 6-7 9 7z M16 26L42 8",
  },
  {
    name: "Instagram",
    handle: ["@wallstreet_telugu1", "@wallstreet_telugu1"],
    text: [
      "Trading updates, the personal journey and educational content.",
      "ట్రేడింగ్ అప్‌డేట్స్, వ్యక్తిగత ప్రయాణం, ఎడ్యుకేషనల్ కంటెంట్.",
    ],
    cta: ["Follow on Instagram", "ఇన్‌స్టాగ్రామ్‌లో ఫాలో అవ్వండి"],
    href: INSTAGRAM_URL,
    live: false,
    d: "M12 6h24a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z M24 17a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M35 13h.01",
  },
];

export default function Platforms() {
  const { t } = useLang();

  return (
    <section
      id="platforms"
      className="relative border-t border-line py-24 lg:py-36"
    >
      <div className="container-premium">
        <Reveal>
          <Eyebrow>{t("Platforms", "ప్లాట్‌ఫామ్స్")}</Eyebrow>
        </Reveal>
        <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.015em] text-ink">
          <MaskLine>
            {t("Follow the journey.", "ప్రయాణాన్ని ఫాలో అవ్వండి.")}
          </MaskLine>
          <MaskLine delay={0.1} className="text-shimmer italic">
            {t("Join where you prefer.", "మీకు నచ్చిన చోట చేరండి.")}
          </MaskLine>
        </h2>

        <div className="mt-16 grid border-t border-line md:grid-cols-3">
          {PLATFORMS.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 0.12}
              className="group relative flex flex-col border-b border-line p-8 transition-colors duration-500 md:border-b-0 md:border-l md:first:border-l-0 lg:p-12"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(60% 50% at 50% 0%, rgba(198,161,91,0.12), transparent 70%)",
                }}
              />
              <svg
                viewBox="0 0 48 48"
                fill="none"
                className="relative h-14 w-14 text-gold"
                aria-hidden
              >
                <motion.path
                  d={p.d}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.6,
                    ease: EASE,
                    delay: 0.2 + i * 0.15,
                  }}
                />
              </svg>
              <div className="relative mt-8 flex flex-wrap items-center gap-4">
                <h3 className="font-display text-4xl text-ink">{p.name}</h3>
                {p.live && (
                  <span className="flex items-center gap-2 border border-gold/40 px-2.5 py-1 text-[0.55rem] tracking-[0.3em] text-gold">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
                    </span>
                    {t("NY SESSION", "NY సెషన్")}
                  </span>
                )}
              </div>
              <p className="relative mt-2 text-[0.65rem] tracking-[0.25em] text-gold">
                {t(...p.handle)}
              </p>
              <p className="relative mt-5 flex-1 text-[0.95rem] leading-7 text-muted">
                {t(...p.text)}
              </p>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine group/btn relative mt-10 inline-flex items-center justify-between gap-3 overflow-hidden border border-gold/40 px-6 py-4 text-[0.68rem] uppercase tracking-[0.22em] text-champagne transition-colors duration-500 hover:bg-gold hover:text-bg"
              >
                {t(...p.cta)}
                <svg
                  width="16"
                  height="10"
                  viewBox="0 0 16 10"
                  fill="none"
                  aria-hidden
                  className="shrink-0 transition-transform duration-500 group-hover/btn:translate-x-1"
                >
                  <path
                    d="M0 5h14M10 1l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
