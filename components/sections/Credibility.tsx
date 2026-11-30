"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (n) => setV(n),
    });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {Math.round(v).toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

const STATS = [
  {
    value: <CountUp to={8000} suffix="+" />,
    label: "Telegram community members",
  },
  {
    value: (
      <span className="inline-flex items-center gap-3">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
        </span>
        LIVE
      </span>
    ),
    label: "Trading during the New York session",
  },
  {
    value: "$10K–$67K",
    label: "Documented profits shared (historical results)",
  },
  { value: "Timestamped", label: "Trade setups shared with actual outcomes" },
];

export default function Credibility() {
  return (
    <section
      aria-label="Credibility"
      className="relative border-b border-line bg-bg"
    >
      <div className="container-premium py-14 lg:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-0">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.1}
              className="lg:border-l lg:border-line lg:px-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <p className="font-display text-[clamp(1.7rem,3.2vw,2.9rem)] leading-none text-champagne">
                {s.value}
              </p>
              <p className="mt-4 max-w-[16rem] text-[0.65rem] leading-5 tracking-[0.2em] text-muted uppercase">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-[0.6rem] tracking-[0.2em] text-muted/80">
          FIGURES PROVIDED BY THE CREATOR. HISTORICAL RESULTS ARE NOT A
          GUARANTEE OF FUTURE PERFORMANCE.
        </p>
      </div>
    </section>
  );
}
