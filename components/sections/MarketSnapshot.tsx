"use client";

import { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";
import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// DEMO DATA — not live. Replace with a real feed later.
const MARKETS = [
  {
    symbol: "XAU/USD",
    name: "Gold",
    open: 2631.2,
    price: 2653.4,
    d: 2,
    values: [42, 38, 45, 28, 32, 18, 25, 12, 20, 7, 13],
  },
  {
    symbol: "BTC/USD",
    name: "Bitcoin",
    open: 94380,
    price: 96420.8,
    d: 2,
    values: [42, 36, 40, 22, 30, 16, 22, 9, 18, 6, 12],
  },
  {
    symbol: "EUR/USD",
    name: "Forex",
    open: 1.0856,
    price: 1.08426,
    d: 5,
    values: [12, 17, 10, 24, 18, 32, 24, 38, 29, 42, 35],
  },
  {
    symbol: "NAS100",
    name: "Nasdaq",
    open: 21560,
    price: 21843.2,
    d: 2,
    values: [40, 34, 37, 22, 30, 14, 20, 11, 16, 5, 10],
  },
];

const fmt = (v: number, d: number) =>
  v.toLocaleString("en-US", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });

function Sparkline({
  values,
  up,
  delay,
}: {
  values: number[];
  up: boolean;
  delay: number;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const step = 120 / (values.length - 1);
  const line = values
    .map((v, i) => `${i ? "L" : "M"}${(i * step).toFixed(1)} ${v}`)
    .join(" ");
  const color = up ? "#C6A15B" : "#C47870";
  return (
    <svg
      viewBox="0 0 120 50"
      preserveAspectRatio="none"
      fill="none"
      className="h-16 w-full overflow-visible"
    >
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${line} L120 50 L0 50 Z`}
        fill={`url(#${id})`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: delay + 0.6 }}
      />
      <motion.path
        d={line}
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: EASE, delay }}
      />
    </svg>
  );
}

export default function MarketSnapshot() {
  const [prices, setPrices] = useState(MARKETS.map((m) => m.price));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setPrices((p) => p.map((v) => v * (1 + (Math.random() - 0.5) * 0.0006)));
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="market"
      className="relative border-y border-line bg-bg-2/60 py-24 lg:py-32"
    >
      <div className="container-premium">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <Eyebrow>Market Snapshot</Eyebrow>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4.5vw,3.75rem)] font-medium leading-[1.02] text-ink">
              <MaskLine>The markets,</MaskLine>
              <MaskLine delay={0.1} className="text-shimmer italic">
                at a glance.
              </MaskLine>
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-xs text-[0.65rem] leading-6 tracking-[0.25em] text-muted">
              DEMO DATA · ILLUSTRATIVE ONLY · NOT LIVE PRICES
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-6 lg:grid-cols-4 lg:gap-x-0">
          {MARKETS.map((m, i) => {
            const price = prices[i];
            const pct = ((price - m.open) / m.open) * 100;
            const up = pct >= 0;
            return (
              <Reveal
                key={m.symbol}
                delay={i * 0.1}
                className="group relative border-t border-line py-8 transition-colors duration-500 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0"
              >
                <span className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" />
                <div className="flex items-baseline justify-between">
                  <p className="text-[0.65rem] font-medium tracking-[0.3em] text-gold">
                    {m.symbol}
                  </p>
                  <p className="text-[0.6rem] uppercase tracking-[0.25em] text-muted">
                    {m.name}
                  </p>
                </div>
                <motion.p
                  key={price.toFixed(m.d)}
                  initial={{ opacity: 0.55 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="mt-6 font-display text-[clamp(1.7rem,3vw,2.6rem)] leading-none tabular-nums text-ink"
                >
                  {fmt(price, m.d)}
                </motion.p>
                <p
                  className={`mt-3 text-xs tracking-[0.15em] tabular-nums ${up ? "text-gold" : "text-[#c47870]"}`}
                >
                  {up ? "▲" : "▼"} {up ? "+" : ""}
                  {pct.toFixed(2)}%
                </p>
                <div className="mt-6 opacity-70 transition-opacity duration-500 group-hover:opacity-100">
                  <Sparkline values={m.values} up={up} delay={0.3 + i * 0.12} />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
