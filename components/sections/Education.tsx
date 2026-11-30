"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";
import { VIDEOS, YOUTUBE_URL } from "@/lib/site";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Shape = {
  d: string;
  c: "gold" | "ivory" | "red";
  w?: number;
  dash?: boolean;
  o?: number;
  f?: boolean;
};
const COLORS = { gold: "#C6A15B", ivory: "#EAE7E0", red: "#C47870" };

const TOPICS: {
  title: string;
  text: string;
  points: string[];
  shapes: Shape[];
}[] = [
  {
    title: "Market Analysis",
    text: "Reading the bigger picture before looking for a trade.",
    points: [
      "Trend and market structure",
      "Key levels and context",
      "What moves gold, crypto, forex and indices",
    ],
    shapes: [
      { d: "M10 60 H310", c: "ivory", dash: true, o: 0.25 },
      { d: "M10 140 H310", c: "ivory", dash: true, o: 0.25 },
      { d: "M10 170 L310 50", c: "ivory", dash: true, o: 0.3 },
      {
        d: "M10 160 C50 150 70 110 110 120 S170 60 210 78 S280 30 310 36",
        c: "gold",
        w: 2,
      },
    ],
  },
  {
    title: "Trading Psychology",
    text: "The edge most traders skip: managing the person behind the trades.",
    points: [
      "Fear, greed and impulsive decisions",
      "Building a repeatable routine",
      "Handling losses with a clear head",
    ],
    shapes: [
      {
        d: "M10 100 L40 30 L65 150 L95 55 L120 160 L150 70 L175 140 L205 80 L230 120 L260 95 L310 100",
        c: "red",
        o: 0.55,
      },
      { d: "M10 100 H310", c: "gold", w: 2 },
    ],
  },
  {
    title: "Technical Analysis",
    text: "Charts as a language: patterns, levels and confirmation.",
    points: [
      "Support, resistance and trendlines",
      "Candlestick behaviour",
      "Entries with confirmation",
    ],
    shapes: [
      {
        d: "M40 160 V110 M70 140 V92 M100 92 V135 M130 120 V72 M160 105 V52 M190 58 V98 M220 80 V38 M250 64 V24 M280 32 V70",
        c: "ivory",
        w: 1,
        o: 0.4,
      },
      {
        d: "M40 150 V120 M70 130 V100 M130 110 V80 M160 95 V60 M220 70 V45 M250 55 V30",
        c: "gold",
        w: 7,
      },
      { d: "M100 100 V125 M190 65 V90 M280 40 V62", c: "ivory", w: 7, o: 0.35 },
      { d: "M10 170 L310 30", c: "gold", dash: true, o: 0.6 },
    ],
  },
  {
    title: "Risk Management",
    text: "Protecting capital first, so you stay in the game.",
    points: [
      "Position sizing",
      "Stop-loss placement",
      "Risk-to-reward thinking",
    ],
    shapes: [
      { d: "M70 40 H260 V110 H70 Z", c: "gold", o: 0.5, f: true },
      { d: "M70 110 H260 V150 H70 Z", c: "red", o: 0.5, f: true },
      { d: "M70 110 H260", c: "ivory", w: 1.5 },
      {
        d: "M10 120 L40 108 L70 112 L110 92 L150 100 L190 70 L230 56 L260 40",
        c: "gold",
        w: 2,
      },
    ],
  },
  {
    title: "Trading for Beginners",
    text: "A clear starting point, from the first chart to the first plan.",
    points: [
      "Core terms in plain language",
      "How markets and orders work",
      "Building a simple plan",
    ],
    shapes: [
      { d: "M10 180 H310", c: "ivory", o: 0.2 },
      {
        d: "M20 180 H80 V145 H140 V110 H200 V75 H260 V40 H300",
        c: "gold",
        w: 2,
      },
    ],
  },
];

export default function Education() {
  const [active, setActive] = useState(0);
  const topic = TOPICS[active];

  return (
    <section
      id="education"
      className="relative border-t border-line bg-bg-2/50 py-24 lg:py-36"
    >
      <div className="container-premium">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <Eyebrow>Education &amp; Content</Eyebrow>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.015em] text-ink">
              <MaskLine>Learn the markets,</MaskLine>
              <MaskLine delay={0.1} className="text-shimmer italic">
                the disciplined way.
              </MaskLine>
            </h2>
          </div>
          <Reveal delay={0.2}>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border border-gold/40 px-7 py-4 text-[0.7rem] uppercase tracking-[0.22em] text-champagne transition-colors duration-500 hover:bg-gold hover:text-bg"
            >
              <svg
                width="11"
                height="12"
                viewBox="0 0 11 12"
                fill="currentColor"
              >
                <path d="M0 0l11 6-11 6z" />
              </svg>
              Watch on YouTube
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Topic list */}
          <Reveal>
            <ul className="border-b border-line">
              {TOPICS.map((t, i) => (
                <li key={t.title}>
                  <button
                    type="button"
                    aria-pressed={active === i}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative flex w-full items-baseline gap-5 border-t border-line py-6 text-left"
                  >
                    <span
                      className={`absolute left-0 top-0 h-full w-px origin-top bg-gold transition-transform duration-500 ${
                        active === i ? "scale-y-100" : "scale-y-0"
                      }`}
                    />
                    <span className="pl-5 text-[0.65rem] tracking-[0.3em] text-gold">
                      0{i + 1}
                    </span>
                    <span
                      className={`font-display text-3xl transition-all duration-500 md:text-4xl ${
                        active === i
                          ? "translate-x-2 text-ink"
                          : "text-muted group-hover:text-ink/80"
                      }`}
                    >
                      {t.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Detail panel */}
          <Reveal delay={0.15}>
            <div
              className="relative aspect-[8/5] overflow-hidden border border-line bg-bg/60"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            >
              <span className="absolute left-4 top-4 text-[0.55rem] tracking-[0.3em] text-muted">
                ILLUSTRATION
              </span>
              <svg
                key={active}
                viewBox="0 0 320 200"
                fill="none"
                className="h-full w-full p-3"
                aria-hidden
              >
                {topic.shapes.map((s, i) =>
                  s.dash ? (
                    <motion.path
                      key={i}
                      d={s.d}
                      stroke={COLORS[s.c]}
                      strokeWidth={s.w ?? 1}
                      strokeDasharray="5 5"
                      vectorEffect="non-scaling-stroke"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: s.o ?? 1 }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.12 }}
                    />
                  ) : (
                    <motion.path
                      key={i}
                      d={s.d}
                      stroke={COLORS[s.c]}
                      strokeWidth={s.w ?? 1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill={s.f ? COLORS[s.c] : "none"}
                      fillOpacity={0.08}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: s.o ?? 1 }}
                      transition={{
                        duration: 1.3,
                        ease: EASE,
                        delay: 0.1 + i * 0.15,
                      }}
                    />
                  ),
                )}
              </svg>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="mt-8"
              >
                <h3 className="font-display text-3xl text-ink">
                  {topic.title}
                </h3>
                <p className="mt-3 max-w-lg text-[0.95rem] leading-7 text-muted">
                  {topic.text}
                </p>
                <ul className="mt-5 space-y-2">
                  {topic.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-3 text-sm text-ink/80"
                    >
                      <span className="h-px w-5 bg-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>

        {/* Videos (real ones only) */}
        <div className="mt-20 lg:mt-28">
          <Reveal>
            <p className="text-[0.65rem] tracking-[0.35em] text-muted">
              LATEST VIDEOS
            </p>
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {VIDEOS.length > 0
              ? VIDEOS.slice(0, 3).map((v, i) => (
                  <Reveal key={v.id} delay={i * 0.1}>
                    <a
                      href={`https://www.youtube.com/watch?v=${v.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block"
                    >
                      <div className="relative aspect-video overflow-hidden border border-line">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                          alt={v.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-4 font-display text-xl text-ink transition-colors group-hover:text-champagne">
                        {v.title}
                      </p>
                    </a>
                  </Reveal>
                ))
              : [0, 1, 2].map((i) => (
                  <Reveal key={i} delay={i * 0.1}>
                    <div className="grid aspect-video place-items-center border border-dashed border-white/15">
                      <div className="text-center">
                        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold">
                          <svg
                            width="12"
                            height="13"
                            viewBox="0 0 11 12"
                            fill="currentColor"
                          >
                            <path d="M0 0l11 6-11 6z" />
                          </svg>
                        </span>
                        <p className="mt-4 text-[0.6rem] tracking-[0.3em] text-muted">
                          COMING SOON
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
          </div>
        </div>
      </div>
    </section>
  );
}
