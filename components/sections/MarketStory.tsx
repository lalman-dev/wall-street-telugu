"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const MarketScene = dynamic(() => import("@/components/three/MarketScene"), {
  ssr: false,
});

const CHAPTERS = [
  {
    n: "01",
    label: "NOISE",
    title: "Markets are",
    accent: "noise.",
    text: "Price moves in every direction. Without a plan, every candle feels like a decision.",
    range: [0, 0.02, 0.2, 0.26],
  },
  {
    n: "02",
    label: "STRATEGY",
    title: "A plan turns noise into",
    accent: "structure.",
    text: "A reason, a setup and a level, decided before the trade, not during it.",
    range: [0.26, 0.32, 0.46, 0.52],
  },
  {
    n: "03",
    label: "DISCIPLINE",
    title: "Process over",
    accent: "emotion.",
    text: "The same routine every session. Consistency is built one candle at a time.",
    range: [0.52, 0.58, 0.7, 0.76],
  },
  {
    n: "04",
    label: "RISK",
    title: "Protect the downside",
    accent: "first.",
    text: "Know your stop, define your target, and let the risk-to-reward do the work.",
    range: [0.76, 0.82, 0.97, 1],
  },
];

function Chapter({
  c,
  p,
}: {
  c: (typeof CHAPTERS)[number];
  p: MotionValue<number>;
}) {
  const opacity = useTransform(p, c.range, [0, 1, 1, 0]);
  const y = useTransform(p, c.range, [40, 0, 0, -40]);
  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute bottom-0 left-0 max-w-2xl"
    >
      <p className="flex items-center gap-4 text-[0.68rem] font-medium tracking-[0.38em] text-gold">
        <span className="h-px w-10 bg-gold" />
        {c.n} / {c.label}
      </p>
      <h3 className="mt-5 font-display text-[clamp(2.3rem,5.4vw,5.25rem)] font-medium leading-[1] tracking-[-0.015em] text-ink">
        {c.title}
        <br />
        <span className="text-shimmer italic">{c.accent}</span>
      </h3>
      <p className="mt-6 max-w-md text-[0.95rem] leading-7 text-ink/80 [text-shadow:0_1px_18px_rgba(8,9,9,0.95)]">
        {c.text}
      </p>
    </motion.div>
  );
}

export default function MarketStory() {
  const ref = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [unsupported, setUnsupported] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
  });

  return (
    <section
      ref={ref}
      aria-label="The market, in motion"
      className="relative h-[400vh] border-b border-line bg-bg"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {unsupported ? (
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 50% at 70% 40%, rgba(198,161,91,0.2), transparent 70%)",
            }}
          />
        ) : (
          <MarketScene
            progress={progress}
            onUnsupported={() => setUnsupported(true)}
          />
        )}

        {/* readability + blending */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-bg/90 via-bg/25 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-bg to-transparent" />

        {/* text scrim */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-linear-to-t from-bg via-bg/80 to-transparent md:hidden" />
        <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(75%_65%_at_18%_88%,rgba(8,9,9,0.92)_0%,rgba(8,9,9,0.7)_40%,transparent_75%)] md:block" />

        <div className="container-premium absolute inset-x-0 top-28 flex items-center justify-between">
          <p className="text-[0.62rem] tracking-[0.4em] text-muted">
            THE MARKET, IN MOTION
          </p>
          <p className="hidden text-[0.62rem] tracking-[0.4em] text-muted md:block">
            SCROLL TO EXPLORE
          </p>
        </div>

        <div className="container-premium absolute inset-x-0 bottom-[12svh]">
          <div className="relative h-[19rem]">
            {CHAPTERS.map((c) => (
              <Chapter key={c.n} c={c} p={scrollYProgress} />
            ))}
          </div>
        </div>

        {/* progress rail */}
        <div className="absolute right-6 top-1/2 hidden h-40 w-px -translate-y-1/2 bg-white/10 md:block lg:right-10">
          <motion.div
            className="h-full w-px origin-top bg-gold"
            style={{ scaleY: scrollYProgress }}
          />
        </div>
      </div>
    </section>
  );
}
