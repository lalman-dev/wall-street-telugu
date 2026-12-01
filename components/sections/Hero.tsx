"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { TraderChart, Crosshair } from "./TraderChart";
import { TELEGRAM_URL, YOUTUBE_URL } from "@/lib/site";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.35 } },
};
const maskLine: Variants = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 1.1, ease: EASE } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const HEADLINE = [
  { text: "Trade with", accent: false },
  { text: "strategy.", accent: true },
  { text: "Grow with", accent: false },
  { text: "discipline.", accent: true },
];

const MARQUEE = [
  "Strategy",
  "Discipline",
  "Risk Management",
  "Patience",
  "Consistency",
  "Market Insights",
];

function PortraitFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="h-[72%] w-[55%] rounded-t-full border border-gold/20 bg-linear-to-b from-gold/10 to-transparent" />
      {process.env.NODE_ENV === "development" && (
        <p className="absolute bottom-44 text-[0.62rem] tracking-[0.3em] text-gold/70">
          ADD public/images/trader-hero.webp
        </p>
      )}
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  // Mouse-driven parallax + spotlight
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const glow = useMotionValue(0);
  const glowSpring = useSpring(glow, { stiffness: 80, damping: 20 });
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const px = useTransform(sx, [-1, 1], [-16, 16]);
  const py = useTransform(sy, [-1, 1], [-10, 10]);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${spotX}px ${spotY}px, rgba(198,161,91,0.10), transparent 65%)`;

  // Scroll-driven depth
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  function onMove(e: React.MouseEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const cx = e.clientX - r.left;
    const cy = e.clientY - r.top;
    spotX.set(cx);
    spotY.set(cy);
    glow.set(1);
    mx.set((cx / r.width) * 2 - 1);
    my.set((cy / r.height) * 2 - 1);
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={onMove}
      onMouseLeave={() => glow.set(0)}
      className="relative isolate min-h-svh overflow-hidden bg-bg"
    >
      {/* ── Atmosphere ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-glow absolute right-[12%] top-[15%] h-[85vh] w-[85vh] rounded-full bg-gold/[0.14] blur-[150px]" />
        <div className="absolute -bottom-[25%] -left-[15%] h-[70vh] w-[70vh] rounded-full bg-gold/[0.05] blur-[160px]" />

        <TraderChart />

        {/* Gold dust */}
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="dust"
            style={{
              left: `${(i * 61 + 7) % 100}%`,
              bottom: `${(i * 37) % 55}%`,
              width: i % 3 === 0 ? 3 : 2,
              height: i % 3 === 0 ? 3 : 2,
              animationDelay: `-${(i * 13) % 14}s`,
              animationDuration: `${11 + (i % 5) * 3}s`,
            }}
          />
        ))}

        {/* Cursor spotlight */}
        {!reduce && (
          <motion.div
            className="absolute inset-0 hidden lg:block"
            style={{ background: spotlight, opacity: glowSpring }}
          />
        )}
      </div>

      {/* ── Portrait ── */}
      <motion.div
        style={{ y: portraitY }}
        className="absolute inset-y-0 right-0 w-full lg:right-[3%] lg:w-[58%]"
      >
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
            style={{ x: reduce ? 0 : px, y: reduce ? 0 : py }}
            className="absolute -inset-[3%] opacity-75 lg:opacity-100"
          >
            <motion.div
              initial={{ opacity: 0, scale: 1.08, filter: "blur(14px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.9, ease: EASE, delay: 0.2 }}
              className="absolute inset-0"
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
                  alt="Wall Street Telugu — trader portrait"
                  fetchPriority="high"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-[62%_6%] lg:object-[50%_8%]"
                />
              )}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {!reduce && <Crosshair x={spotX} y={spotY} visible={glowSpring} />}

      {/* ── Content ── */}
      <motion.div
        style={{ y: reduce ? 0 : contentY, opacity: contentOpacity }}
        className="container-premium relative z-10 flex min-h-[100svh] flex-col justify-end pb-32 pt-32 lg:justify-center lg:pb-28"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <div>
              <p
                lang="te"
                className="mb-2 font-telugu text-[1.4rem] leading-none text-champagne sm:text-[1.6rem]"
              >
                వాల్ స్ట్రీట్ తెలుగు
              </p>
              <p className="text-[0.68rem] font-medium tracking-[0.38em] text-gold">
                WALL STREET TELUGU
              </p>
              <p className="mt-1.5 text-[0.6rem] tracking-[0.3em] text-muted">
                TRADING • EDUCATION • MARKET INSIGHTS
              </p>
            </div>
          </motion.div>

          <h1 className="mt-8 font-display text-[clamp(2.9rem,min(6.4vw,10.5vh),6.25rem)] font-medium leading-[0.98] tracking-[-0.015em] text-ink">
            {HEADLINE.map((l) => (
              <span
                key={l.text}
                className="-mb-[0.14em] block overflow-hidden pb-[0.14em]"
              >
                <motion.span
                  variants={maskLine}
                  className={`block ${l.accent ? "text-shimmer italic" : ""}`}
                >
                  {l.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-md text-[0.95rem] leading-7 text-muted"
          >
            A smarter approach to understanding the markets, building
            discipline, and developing a long-term trading mindset.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine group relative inline-flex items-center gap-3 overflow-hidden bg-linear-to-b from-champagne to-gold px-8 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-bg transition-transform duration-500 hover:-translate-y-0.5"
            >
              Join Free Telegram
              <svg
                width="16"
                height="10"
                viewBox="0 0 16 10"
                fill="none"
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
              className="group inline-flex items-center gap-3 border border-white/15 px-8 py-4 text-[0.7rem] uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:border-gold/60 hover:text-champagne"
            >
              <svg
                width="11"
                height="12"
                viewBox="0 0 11 12"
                fill="currentColor"
              >
                <path d="M0 0l11 6-11 6z" />
              </svg>
              Watch Live Trading
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Side tag */}
      <p className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 text-[0.6rem] tracking-[0.5em] text-muted [writing-mode:vertical-rl] xl:block">
        DUBAI · UAE
      </p>

      {/* Scroll cue */}
      <div
        aria-hidden
        className="absolute bottom-20 left-1/2 z-10 hidden h-12 w-px -translate-x-1/2 overflow-hidden lg:block"
      >
        <div className="scroll-cue h-full w-px bg-linear-to-b from-gold to-transparent" />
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
                <span key={w + g} className="flex items-center">
                  <span className="px-8 text-[0.62rem] uppercase tracking-[0.4em] text-muted">
                    {w}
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
