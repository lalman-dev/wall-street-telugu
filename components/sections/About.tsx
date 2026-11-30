"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";

const THEMES = [
  "Learning the markets",
  "Discipline",
  "Risk management",
  "Patience",
  "Strategy",
  "Consistency",
];

const SOFT_MASK =
  "radial-gradient(ellipse 80% 75% at 50% 45%, #000 55%, transparent 100%)";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const [failed, setFailed] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden py-28 lg:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[10%] top-[10%] h-[60vh] w-[60vh] rounded-full bg-gold/[0.07] blur-[150px]"
      />

      <div className="container-premium relative grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        {/* Portrait */}
        <Reveal
          y={40}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div
            aria-hidden
            className="absolute -left-5 -top-5 h-full w-full border border-gold/25"
          />
          <div
            className="relative aspect-[4/5] overflow-hidden bg-bg-2"
            style={{ WebkitMaskImage: SOFT_MASK, maskImage: SOFT_MASK }}
          >
            {failed ? (
              <div className="absolute inset-0 grid place-items-center">
                <div className="h-[75%] w-[60%] rounded-t-full border border-gold/20 bg-linear-to-b from-gold/10 to-transparent" />
                {process.env.NODE_ENV === "development" && (
                  <p className="absolute bottom-10 text-[0.6rem] tracking-[0.3em] text-gold/70">
                    ADD public/images/trader-about.webp
                  </p>
                )}
              </div>
            ) : (
              <motion.div
                style={{ y }}
                className="absolute inset-x-0 -top-[8%] h-[116%]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={(el) => {
                    if (el && el.complete && el.naturalWidth === 0)
                      setFailed(true);
                  }}
                  src="/images/trader-about.webp"
                  alt="Wall Street Telugu — portrait"
                  loading="lazy"
                  onError={() => setFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              </motion.div>
            )}
          </div>
          <p className="mt-5 text-[0.6rem] tracking-[0.4em] text-muted">
            DUBAI · UAE
          </p>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <Eyebrow>About</Eyebrow>
          </Reveal>
          <h2 className="mt-6 font-display text-[clamp(2.6rem,5.4vw,5rem)] font-medium leading-[0.98] tracking-[-0.015em] text-ink">
            <MaskLine>Beyond charts.</MaskLine>
            <MaskLine delay={0.1}>Built on</MaskLine>
            <MaskLine delay={0.2} className="text-shimmer italic">
              discipline.
            </MaskLine>
          </h2>

          <Reveal
            delay={0.15}
            className="mt-10 max-w-xl space-y-5 text-[0.98rem] leading-8 text-muted"
          >
            <p>
              Wall Street Telugu is about the part of trading that a chart
              can&rsquo;t show: the habits behind every decision. Before any
              setup, there is a mindset.
            </p>
            <p>
              Here the markets are treated as a craft, learned patiently,
              practised with discipline and explained clearly, so that more
              people can understand how trading really works.
            </p>
          </Reveal>

          <ul className="mt-12 grid max-w-xl grid-cols-2 gap-x-8">
            {THEMES.map((t, i) => (
              <Reveal key={t} delay={0.1 + i * 0.06}>
                <li className="group flex items-baseline gap-4 border-t border-line py-4 transition-colors duration-500 hover:border-gold/50">
                  <span className="text-[0.6rem] tracking-[0.3em] text-gold">
                    0{i + 1}
                  </span>
                  <span className="font-display text-xl text-ink transition-colors duration-500 group-hover:text-champagne">
                    {t}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
