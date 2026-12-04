"use client";

import { useState } from "react";
import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { TELEGRAM_URL } from "@/lib/site";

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

const { BUILDINGS, WINDOWS } = (() => {
  const r = rng(5);
  const b: { x: number; w: number; h: number }[] = [];
  const win: { x: number; y: number; tw: boolean; d: number }[] = [];
  let x = -20;
  while (x < 1460) {
    const w = r1(28 + r() * 46);
    const h = r1(40 + r() * 120);
    b.push({ x: r1(x), w, h });
    const n = Math.floor((w * h) / 1200);
    for (let k = 0; k < n; k++) {
      win.push({
        x: r1(x + 4 + r() * (w - 8)),
        y: r1(300 - h + 8 + r() * (h - 16)),
        tw: r() > 0.7,
        d: r1(r() * 6),
      });
    }
    x += w + r() * 6;
  }
  return { BUILDINGS: b, WINDOWS: win };
})();

const BOKEH = [
  { l: "12%", t: "22%", s: 70, d: 0 },
  { l: "28%", t: "58%", s: 46, d: 3 },
  { l: "46%", t: "30%", s: 90, d: 6 },
  { l: "63%", t: "64%", s: 54, d: 2 },
  { l: "78%", t: "26%", s: 76, d: 8 },
  { l: "90%", t: "56%", s: 44, d: 5 },
];

export default function Community() {
  const { t: tr } = useLang();
  const [photo, setPhoto] = useState<"unknown" | "ok" | "none">("unknown");

  return (
    <section
      id="community"
      className="relative isolate overflow-hidden border-t border-line"
    >
      <style>{`
        @keyframes wst-twinkle { 0%,100% { opacity: .15 } 50% { opacity: .9 } }
        @keyframes wst-ring { 0% { transform: scale(1); opacity: .55 } 100% { transform: scale(1.16, 1.55); opacity: 0 } }
        .wst-twinkle { animation: wst-twinkle 4s ease-in-out infinite; }
        .wst-ring { animation: wst-ring 3s ease-out infinite; }
      `}</style>

      {/* Atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-bg"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(75% 55% at 50% 100%, rgba(198,161,91,0.30), transparent 70%)",
          }}
        />
        {BOKEH.map((b, i) => (
          <span
            key={i}
            className="animate-glow absolute rounded-full bg-gold/20 blur-2xl"
            style={{
              left: b.l,
              top: b.t,
              width: b.s,
              height: b.s,
              animationDelay: `-${b.d}s`,
            }}
          />
        ))}

        {photo !== "none" && (
          <img
            ref={(el) => {
              if (el && el.complete)
                setPhoto(el.naturalWidth > 0 ? "ok" : "none");
            }}
            src="/images/dubai-night.webp"
            alt=""
            onLoad={() => setPhoto("ok")}
            onError={() => setPhoto("none")}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              photo === "ok" ? "opacity-45" : "opacity-0"
            }`}
          />
        )}

        {photo !== "ok" && (
          <svg
            viewBox="0 0 1440 300"
            preserveAspectRatio="xMidYMax slice"
            className="absolute inset-x-0 bottom-0 h-[42%] w-full"
          >
            {BUILDINGS.map((b, i) => (
              <rect
                key={i}
                x={b.x}
                y={300 - b.h}
                width={b.w}
                height={b.h}
                fill="#0a0b0b"
                stroke="rgba(198,161,91,0.14)"
                strokeWidth="1"
              />
            ))}
            <path
              d="M1062 300 L1068 170 L1074 120 L1079 70 L1082 6 L1085 70 L1090 120 L1096 170 L1102 300 Z"
              fill="#0a0b0b"
              stroke="rgba(198,161,91,0.4)"
              strokeWidth="1"
            />
            <circle
              cx="1082"
              cy="6"
              r="2.2"
              fill="#E1C786"
              className="wst-twinkle"
            />
            {WINDOWS.map((w, i) => (
              <rect
                key={i}
                x={w.x}
                y={w.y}
                width="2"
                height="3"
                fill="#E1C786"
                opacity="0.5"
                className={w.tw ? "wst-twinkle" : undefined}
                style={w.tw ? { animationDelay: `-${w.d}s` } : undefined}
              />
            ))}
          </svg>
        )}

        <div className="absolute inset-0 bg-linear-to-b from-bg via-bg/30 to-bg/20" />
      </div>

      {/* Content */}
      <div className="container-premium flex min-h-[88svh] flex-col items-center justify-center py-32 text-center">
        <Reveal className="flex justify-center">
          <Eyebrow>{tr("Community", "కమ్యూనిటీ")}</Eyebrow>
        </Reveal>

        <h2 className="mt-8 max-w-4xl font-display text-[clamp(2.4rem,5.6vw,5.25rem)] font-medium leading-[1.02] tracking-[-0.015em] text-ink">
          <MaskLine>{tr("Your journey in the markets", "మార్కెట్‌లో మీ ప్రయాణం")}</MaskLine>
          <MaskLine delay={0.1}>{tr("starts with the right", "సరైన మైండ్‌సెట్‌తో")}</MaskLine>
          <MaskLine delay={0.2} className="text-shimmer italic">
            {tr("mindset.", "మొదలవుతుంది.")}
          </MaskLine>
        </h2>

        <Reveal
          delay={0.3}
          className="mt-8 max-w-md text-[0.98rem] leading-8 text-muted"
        >
          <p>
            {tr("Follow along, keep learning, and explore the content, one disciplined step at a time.", "ఫాలో అవ్వండి, నేర్చుకుంటూ ఉండండి, క్రమశిక్షణతో ఒక్కో అడుగు ముందుకు వేయండి.")}
          </p>
        </Reveal>

        <Reveal delay={0.45} className="mt-12">
          <div className="relative inline-block">
            <span
              aria-hidden
              className="wst-ring pointer-events-none absolute inset-0 border border-gold/50"
            />
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine group relative inline-flex items-center gap-4 overflow-hidden bg-linear-to-b from-champagne to-gold px-10 py-5 text-[0.75rem] font-semibold uppercase tracking-[0.25em] text-bg transition-transform duration-500 hover:-translate-y-0.5"
            >
              {tr("Join the Free Telegram Community", "ఉచిత టెలిగ్రామ్ కమ్యూనిటీలో చేరండి")}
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
