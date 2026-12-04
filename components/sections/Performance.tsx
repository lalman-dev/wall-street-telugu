"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import ImageSlot from "@/components/ui/ImageSlot";
import { MockPnl, MockTrades, MockStatement } from "@/components/ui/Mocks";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DAYS = 252;
const SERIES: number[] = (() => {
  const r = rng(21);
  const out = [10000];
  let v = 10000;
  for (let i = 1; i < DAYS; i++) {
    const bias = i % 47 > 38 ? -0.0042 : 0.0009;
    v *= 1 + (r() - 0.46) * 0.011 + bias;
    out.push(Math.round(v * 100) / 100);
  }
  return out;
})();

const RANGES = [
  { k: "1M", n: 22 },
  { k: "3M", n: 64 },
  { k: "6M", n: 127 },
  { k: "1Y", n: 252 },
];

const MONTHS = [
  "Dec",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
];
const MONTHLY = MONTHS.map((_, i) => {
  const a = SERIES[Math.min(i * 21, DAYS - 1)];
  const b = SERIES[Math.min((i + 1) * 21, DAYS - 1)];
  return b / a - 1;
});
const MAXM = Math.max(...MONTHLY.map((m) => Math.abs(m)));

const dateOf = (i: number) =>
  new Date(
    Date.UTC(2025, 11, 1) + Math.round(i * (364 / (DAYS - 1))) * 86400000,
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

const money = (v: number) =>
  `$${v.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
const pctFmt = (v: number) =>
  `${v >= 0 ? "+" : "−"}${Math.abs(v * 100).toFixed(2)}%`;

const TRADES: {
  when: string;
  pair: string;
  side: string;
  result: string;
  out: string;
  win: boolean | null;
}[] = [
  {
    when: "Mon · 09:35 NY",
    pair: "XAU/USD",
    side: "Long",
    result: "+2.1R",
    out: "Target hit",
    win: true,
  },
  {
    when: "Tue · 10:12 NY",
    pair: "NAS100",
    side: "Short",
    result: "−1.0R",
    out: "Stop hit",
    win: false,
  },
  {
    when: "Wed · 09:48 NY",
    pair: "EUR/USD",
    side: "Long",
    result: "+1.4R",
    out: "Target hit",
    win: true,
  },
  {
    when: "Wed · 13:05 NY",
    pair: "XAU/USD",
    side: "Short",
    result: "0.0R",
    out: "Break-even",
    win: null,
  },
  {
    when: "Thu · 09:41 NY",
    pair: "BTC/USD",
    side: "Long",
    result: "+3.0R",
    out: "Target hit",
    win: true,
  },
  {
    when: "Fri · 10:27 NY",
    pair: "NAS100",
    side: "Long",
    result: "−1.0R",
    out: "Stop hit",
    win: false,
  },
];

const PROOFS = [
  {
    src: "/images/proof/pnl-1.webp",
    caption: "Sample P&L statement",
    mock: <MockPnl />,
  },
  {
    src: "/images/proof/pnl-2.webp",
    caption: "Sample trade execution",
    mock: <MockTrades />,
  },
  {
    src: "/images/proof/pnl-3.webp",
    caption: "Sample account summary",
    mock: <MockStatement />,
  },
];

export default function Performance() {
  const { t: tr } = useLang();
  const [range, setRange] = useState(3);
  const [hover, setHover] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const n = RANGES[range].n;
  const offset = DAYS - n;

  const { path, area, pts, stats } = useMemo(() => {
    const data = SERIES.slice(offset);
    const min = Math.min(...data);
    const max = Math.max(...data);
    const w = 800,
      h = 300,
      pad = 24;
    const pts = data.map((v, i) => [
      (i / (data.length - 1)) * w,
      pad + (1 - (v - min) / (max - min || 1)) * (h - pad * 2),
    ]);
    const path = pts
      .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(" ");
    let peak = data[0],
      dd = 0,
      up = 0;
    data.forEach((v, i) => {
      if (v > peak) peak = v;
      dd = Math.min(dd, (v - peak) / peak);
      if (i > 0 && v > data[i - 1]) up++;
    });
    return {
      path,
      area: `${path} L${w} ${h} L0 ${h} Z`,
      pts,
      stats: {
        ret: data[data.length - 1] / data[0] - 1,
        dd,
        win: up / (data.length - 1),
      },
    };
  }, [offset]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const hv = hover !== null && hover < n ? hover : null;
  const hx = hv !== null ? (hv / (n - 1)) * 100 : 0;
  const hy = hv !== null ? (pts[hv][1] / 300) * 100 : 0;
  const hvVal = hv !== null ? SERIES[offset + hv] : 0;

  return (
    <section
      id="performance"
      className="relative border-t border-line bg-bg-2/50 py-24 lg:py-36"
    >
      <div className="container-premium">
        <Reveal>
          <Eyebrow>{tr("Performance", "ఫలితాలు")}</Eyebrow>
        </Reveal>
        <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.015em] text-ink">
          <MaskLine>{tr("Results, shown plainly.", "ఫలితాలు, స్పష్టంగా.")}</MaskLine>
          <MaskLine delay={0.1} className="text-shimmer italic">
            {tr("Wins and losses.", "లాభాలు, నష్టాలు.")}
          </MaskLine>
        </h2>

        {/* Disclosure */}
        <Reveal
          delay={0.1}
          className="mt-10 max-w-3xl border-l border-gold/60 bg-gold/[0.04] px-6 py-5"
        >
          <p className="text-[0.62rem] font-medium tracking-[0.3em] text-gold">
            {tr("HISTORICAL PERFORMANCE ONLY", "గత ఫలితాలు మాత్రమే")}
          </p>
          <p className="mt-3 text-sm leading-7 text-muted">
            {tr("Past results do not guarantee or predict future returns. Trading leveraged products carries a high risk of loss, including the loss of all capital. The chart, monthly bars and trade log below use illustrative demo data until verified statements are connected.", "గత ఫలితాలు భవిష్యత్ రాబడికి హామీ కాదు, ఊహించడానికి కూడా సరిపోవు. లెవరేజ్డ్ ప్రొడక్ట్స్ ట్రేడింగ్‌లో మొత్తం క్యాపిటల్ కోల్పోయే ప్రమాదంతో సహా అధిక రిస్క్ ఉంటుంది. కింద ఉన్న చార్ట్, మంత్లీ బార్స్, ట్రేడ్ లాగ్‌లో ధృవీకరించిన స్టేట్‌మెంట్స్ కనెక్ట్ చేసే వరకు ఉదాహరణ డెమో డేటా ఉపయోగించాం.")}
          </p>
        </Reveal>

        {/* Chart */}
        <Reveal
          delay={0.1}
          className="mt-14 border border-line bg-bg/60 p-5 md:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <p className="font-display text-2xl text-ink">Account growth</p>
              <span className="border border-gold/40 px-2 py-1 text-[0.55rem] tracking-[0.3em] text-gold">
                DEMO DATA
              </span>
            </div>
            <div role="tablist" aria-label="Range" className="flex gap-1">
              {RANGES.map((r, i) => (
                <button
                  key={r.k}
                  role="tab"
                  aria-selected={range === i}
                  onClick={() => {
                    setRange(i);
                    setHover(null);
                  }}
                  className={`px-4 py-2 text-[0.65rem] tracking-[0.2em] transition-colors duration-300 ${
                    range === i
                      ? "bg-gold text-bg"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {r.k}
                </button>
              ))}
            </div>
          </div>

          <div
            className="relative mt-6 aspect-[8/3] w-full cursor-crosshair touch-pan-y select-none"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const f = Math.min(
                1,
                Math.max(0, (e.clientX - r.left) / r.width),
              );
              setHover(Math.round(f * (n - 1)));
            }}
            onPointerLeave={() => setHover(null)}
          >
            <svg
              viewBox="0 0 800 300"
              preserveAspectRatio="none"
              fill="none"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id="perfFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#C6A15B" stopOpacity="0.28" />
                  <stop offset="1" stopColor="#C6A15B" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[75, 150, 225].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="800"
                  y1={y}
                  y2={y}
                  stroke="rgba(255,255,255,0.05)"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <motion.path
                key={`a${range}`}
                d={area}
                fill="url(#perfFill)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              />
              <motion.path
                key={`l${range}`}
                d={path}
                stroke="#C6A15B"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: EASE }}
              />
            </svg>

            {hv !== null && (
              <>
                <div
                  className="pointer-events-none absolute inset-y-0 w-px bg-white/20"
                  style={{ left: `${hx}%` }}
                />
                <div
                  className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold bg-bg"
                  style={{ left: `${hx}%`, top: `${hy}%` }}
                />
                <div
                  className="pointer-events-none absolute top-2 -translate-x-1/2 border border-line bg-bg/90 px-3 py-2 text-xs backdrop-blur-sm"
                  style={{ left: `${Math.min(88, Math.max(12, hx))}%` }}
                >
                  <p className="text-[0.6rem] tracking-[0.2em] text-muted">
                    {dateOf(offset + hv)}
                  </p>
                  <p className="mt-1 font-display text-lg text-champagne tabular-nums">
                    {money(hvVal)}
                  </p>
                  <p
                    className={`tabular-nums ${hvVal >= SERIES[offset] ? "text-gold" : "text-[#c47870]"}`}
                  >
                    {pctFmt(hvVal / SERIES[offset] - 1)}
                  </p>
                </div>
              </>
            )}
          </div>
        </Reveal>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-0">
          {[
            {
              l: "Return (demo)",
              v: pctFmt(stats.ret),
              c: stats.ret >= 0 ? "text-gold" : "text-[#c47870]",
            },
            { l: "Max drawdown", v: pctFmt(stats.dd), c: "text-[#c47870]" },
            {
              l: "Winning days",
              v: `${Math.round(stats.win * 100)}%`,
              c: "text-ink",
            },
            { l: "Period", v: RANGES[range].k, c: "text-ink" },
          ].map((s) => (
            <div
              key={s.l}
              className="lg:border-l lg:border-line lg:px-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <p className="text-[0.62rem] tracking-[0.3em] text-muted uppercase">
                {s.l}
              </p>
              <p className={`mt-3 font-display text-4xl tabular-nums ${s.c}`}>
                {s.v}
              </p>
            </div>
          ))}
        </div>

        {/* Monthly + trade log */}
        <div className="mt-20 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="flex items-center justify-between">
              <p className="font-display text-2xl text-ink">Monthly returns</p>
              <span className="text-[0.55rem] tracking-[0.3em] text-gold">
                DEMO
              </span>
            </div>
            <div className="relative mt-8 flex h-44 items-stretch gap-1.5">
              <div className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
              {MONTHLY.map((m, i) => {
                const h = (Math.abs(m) / MAXM) * 46;
                const up = m >= 0;
                return (
                  <div
                    key={i}
                    className="group relative flex-1"
                    title={`${MONTHS[i]}: ${pctFmt(m)}`}
                  >
                    <motion.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.9,
                        ease: EASE,
                        delay: i * 0.05,
                      }}
                      className={`absolute inset-x-[18%] ${up ? "bottom-1/2 bg-gold/80" : "top-1/2 bg-[#c47870]/70"}`}
                      style={{
                        height: `${h}%`,
                        transformOrigin: up ? "bottom" : "top",
                      }}
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex gap-1.5">
              {MONTHS.map((m) => (
                <span
                  key={m}
                  className="flex-1 text-center text-[0.55rem] tracking-[0.15em] text-muted"
                >
                  {m.toUpperCase()}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex items-center justify-between">
              <p className="font-display text-2xl text-ink">
                Setups and outcomes
              </p>
              <span className="text-[0.55rem] tracking-[0.3em] text-gold">
                DEMO
              </span>
            </div>
            <div className="mt-6 overflow-x-auto">
              <div className="min-w-[30rem] text-sm">
                <div className="grid grid-cols-[1.4fr_1fr_0.7fr_0.7fr_1fr] gap-3 border-b border-line pb-3 text-[0.55rem] tracking-[0.25em] text-muted">
                  <span>TIME</span>
                  <span>PAIR</span>
                  <span>SIDE</span>
                  <span>RESULT</span>
                  <span>OUTCOME</span>
                </div>
                {TRADES.map((t) => (
                  <div
                    key={t.when}
                    className="grid grid-cols-[1.4fr_1fr_0.7fr_0.7fr_1fr] gap-3 border-b border-line py-3.5 text-ink/90"
                  >
                    <span className="text-muted">{t.when}</span>
                    <span>{t.pair}</span>
                    <span>{t.side}</span>
                    <span
                      className={`tabular-nums ${t.win === true ? "text-gold" : t.win === false ? "text-[#c47870]" : "text-muted"}`}
                    >
                      {t.result}
                    </span>
                    <span className="text-muted">{t.out}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-4 text-xs text-muted">
              Losses are shown alongside wins. Real entries carry timestamps and
              screenshots.
            </p>
          </Reveal>
        </div>

        {/* Proof */}
        <div className="mt-24">
          <Reveal>
            <p className="text-[0.65rem] tracking-[0.35em] text-muted">
              P&amp;L AND EXECUTION SCREENSHOTS
            </p>
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {PROOFS.map((p, i) => (
              <Reveal key={p.src} delay={i * 0.1}>
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="group block w-full text-left"
                >
                  <ImageSlot
                    src={p.src}
                    alt={p.caption}
                    label={p.caption.toUpperCase()}
                    fallback={p.mock}
                    className="aspect-[4/3] border border-line transition-colors duration-500 group-hover:border-gold/50"
                  />
                  <p className="mt-3 text-[0.6rem] tracking-[0.25em] text-muted transition-colors group-hover:text-champagne">
                    {p.caption.toUpperCase()} · VIEW LARGER ↗
                  </p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[70] grid place-items-center bg-bg/92 p-6 backdrop-blur-md"
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute right-6 top-6 text-3xl text-ink"
              onClick={() => setLightbox(null)}
            >
              ×
            </button>
            <div
              className="w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <ImageSlot
                src={PROOFS[lightbox].src}
                alt={PROOFS[lightbox].caption}
                label={PROOFS[lightbox].caption.toUpperCase()}
                fallback={PROOFS[lightbox].mock}
                className="aspect-[4/3] border border-line"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
