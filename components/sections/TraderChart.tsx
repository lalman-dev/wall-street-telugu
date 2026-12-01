"use client";

import { useEffect, useState } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";

const W = 1440;
const H = 640;
const N = 46;
const STEP = W / N;

type Candle = { x: number; o: number; c: number; h: number; l: number };

const r1 = (n: number) => Math.round(n * 10) / 10;

function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Deterministic demo candles (y grows downward, so lower y = higher price)
const CANDLES: Candle[] = (() => {
  const rnd = rng(11);
  const out: Candle[] = [];
  let prev = 540;
  for (let i = 0; i < N; i++) {
    const drift = i % 11 > 7 ? 12 : -11;
    const o = r1(prev);
    const c = r1(Math.max(80, Math.min(590, o + (rnd() - 0.5) * 64 + drift)));
    const h = r1(Math.min(o, c) - (4 + rnd() * 22));
    const l = r1(Math.max(o, c) + (4 + rnd() * 22));
    out.push({ x: r1(i * STEP + STEP / 2), o, c, h, l });
    prev = c;
  }
  return out;
})();

const LAST = CANDLES[N - 1];
const ENTRY_I = 26;
const ENTRY_Y = CANDLES[ENTRY_I].c;
const TP_Y = Math.max(40, ENTRY_Y - 120);
const SL_Y = ENTRY_Y + 60;
const BOX_X0 = CANDLES[ENTRY_I].x;
const BOX_W = CANDLES[N - 4].x - BOX_X0;
const RR = Math.round((ENTRY_Y - TP_Y) / (SL_Y - ENTRY_Y));

const MA_D = (() => {
  let d = "";
  for (let i = 7; i < N; i++) {
    let s = 0;
    for (let k = 0; k < 8; k++) s += CANDLES[i - k].c;
    d += `${d ? "L" : "M"}${CANDLES[i].x} ${r1(s / 8)} `;
  }
  return d.trim();
})();

const GRID = [1, 2, 3, 4, 5].map((i) => r1((H / 6) * i));
const pct = (v: number, t: number) => `${((v / t) * 100).toFixed(2)}%`;
const toPrice = (y: number) =>
  (2480 + (H - y) * 0.5).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function CandleShape({
  x,
  o,
  c,
  h,
  l,
  i,
  live,
}: Candle & { i: number; live?: boolean }) {
  const up = c <= o;
  const top = Math.min(o, c);
  const body = Math.max(Math.abs(o - c), 2);
  const hi = Math.min(h, top - 2);
  const lo = Math.max(l, top + body + 2);
  const stroke = up ? "rgba(198,161,91,0.75)" : "rgba(234,231,224,0.32)";
  return (
    <g className="candle" style={{ animationDelay: `${0.5 + i * 0.05}s` }}>
      <line
        x1={x}
        x2={x}
        y1={hi}
        y2={lo}
        stroke={stroke}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <rect
        x={x - 6}
        y={top}
        width="12"
        height={body}
        fill={up ? "rgba(198,161,91,0.24)" : "rgba(234,231,224,0.07)"}
        stroke={stroke}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        style={
          live ? { transition: "y 0.9s ease, height 0.9s ease" } : undefined
        }
      />
    </g>
  );
}

export function TraderChart() {
  const [liveC, setLiveC] = useState(LAST.c);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setLiveC((p) =>
        Math.max(
          LAST.o - 50,
          Math.min(LAST.o + 50, p + (Math.random() - 0.5) * 18),
        ),
      );
    }, 1200);
    return () => window.clearInterval(id);
  }, []);

  const liveUp = liveC <= LAST.o;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-[14%] left-0 right-0 lg:right-[30%]"
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        fill="none"
        className="h-full w-full opacity-60 lg:opacity-100"
        style={{
          WebkitMaskImage:
            "linear-gradient(90deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.5) 30%, #000 55%)",
          maskImage:
            "linear-gradient(90deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.5) 30%, #000 55%)",
        }}
      >
        {GRID.map((y) => (
          <line
            key={y}
            x1="0"
            x2={W}
            y1={y}
            y2={y}
            stroke="rgba(255,255,255,0.045)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}

        {/* Risk / reward position */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.4, duration: 1.2 }}
        >
          <rect
            x={BOX_X0}
            y={TP_Y}
            width={BOX_W}
            height={ENTRY_Y - TP_Y}
            fill="rgba(198,161,91,0.08)"
          />
          <rect
            x={BOX_X0}
            y={ENTRY_Y}
            width={BOX_W}
            height={SL_Y - ENTRY_Y}
            fill="rgba(196,120,112,0.09)"
          />
          <line
            x1={BOX_X0}
            x2={BOX_X0 + BOX_W}
            y1={TP_Y}
            y2={TP_Y}
            stroke="rgba(198,161,91,0.7)"
            strokeWidth="1"
            strokeDasharray="5 5"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1={BOX_X0}
            x2={BOX_X0 + BOX_W}
            y1={ENTRY_Y}
            y2={ENTRY_Y}
            stroke="rgba(234,231,224,0.4)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1={BOX_X0}
            x2={BOX_X0 + BOX_W}
            y1={SL_Y}
            y2={SL_Y}
            stroke="rgba(196,120,112,0.65)"
            strokeWidth="1"
            strokeDasharray="5 5"
            vectorEffect="non-scaling-stroke"
          />
        </motion.g>

        {CANDLES.slice(0, N - 1).map((c, i) => (
          <CandleShape key={i} {...c} i={i} />
        ))}
        <CandleShape {...LAST} c={r1(liveC)} i={N - 1} live />

        {/* Moving average */}
        <motion.path
          d={MA_D}
          stroke="#E1C786"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 3, ease: [0.22, 1, 0.36, 1], delay: 1 }}
        />
      </svg>

      {/* Labels (HTML so text never distorts) */}
      <motion.div
        className="absolute inset-0 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6, duration: 1 }}
      >
        <span
          className="absolute -translate-y-[130%] text-[0.55rem] tracking-[0.3em] text-gold"
          style={{ left: `calc(${pct(BOX_X0, W)} + 8px)`, top: pct(TP_Y, H) }}
        >
          TARGET
        </span>
        <span
          className="absolute -translate-y-[130%] text-[0.55rem] tracking-[0.3em] text-ink/60"
          style={{
            left: `calc(${pct(BOX_X0, W)} + 8px)`,
            top: pct(ENTRY_Y, H),
          }}
        >
          ENTRY
        </span>
        <span
          className="absolute translate-y-[40%] text-[0.55rem] tracking-[0.3em] text-[#c47870]"
          style={{ left: `calc(${pct(BOX_X0, W)} + 8px)`, top: pct(SL_Y, H) }}
        >
          STOP LOSS
        </span>
        <span
          className="absolute -translate-x-1/2 -translate-y-1/2 border border-gold/30 bg-bg/70 px-2.5 py-1 text-[0.55rem] tracking-[0.3em] text-champagne backdrop-blur-sm"
          style={{
            left: pct(BOX_X0 + BOX_W / 2, W),
            top: pct((TP_Y + ENTRY_Y) / 2, H),
          }}
        >
          RISK 1 : REWARD {RR}
        </span>

        {/* Live price chip (demo) */}
        <span
          className="absolute flex -translate-x-full -translate-y-[170%] items-center gap-2 border border-line bg-bg/75 px-3 py-1.5 text-[0.6rem] tracking-[0.2em] text-ink backdrop-blur-sm"
          style={{
            left: pct(LAST.x, W),
            top: pct(liveC, H),
            transition: "top 0.9s ease",
          }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
          XAU/USD <span className="text-champagne">{toPrice(liveC)}</span>
          <span className={liveUp ? "text-gold" : "text-[#c47870]"}>
            {liveUp ? "▲" : "▼"}
          </span>
          <span className="text-muted">DEMO</span>
        </span>
      </motion.div>
    </div>
  );
}

/** Cursor-following crosshair with a price tag (demo scale) */
export function Crosshair({
  x,
  y,
  visible,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  visible: MotionValue<number>;
}) {
  const price = useTransform(y, (v) => (2790 - v * 0.5).toFixed(2));
  return (
    <motion.div
      aria-hidden
      style={{ opacity: visible }}
      className="pointer-events-none absolute inset-0 z-[5] hidden lg:block"
    >
      <motion.div
        style={{ x }}
        className="absolute inset-y-0 left-0 w-px bg-linear-to-b from-transparent via-white/20 to-transparent"
      />
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"
      />
      <motion.div style={{ y }} className="absolute right-4 top-0">
        <motion.span className="block -translate-y-1/2 bg-gold px-2 py-1 text-[0.6rem] font-medium tracking-[0.1em] text-bg">
          {price}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
