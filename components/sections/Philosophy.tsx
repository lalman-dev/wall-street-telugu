"use client";

import { motion } from "framer-motion";
import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PRINCIPLES = [
  {
    n: "01",
    title: "Strategy",
    text: "Every trade starts with a reason, a setup, and a plan.",
    d: "M4 46 L18 32 L28 38 L44 16 L60 22 M50 12 L60 22 L48 26",
  },
  {
    n: "02",
    title: "Discipline",
    text: "Consistency comes from following the process, not emotions.",
    d: "M4 50 L60 14 M18 44 V56 M32 33 V56 M46 23 V56",
  },
  {
    n: "03",
    title: "Risk",
    text: "Protecting capital matters more than chasing opportunities.",
    d: "M10 12 H54 V52 H10 Z M10 34 H54",
  },
  {
    n: "04",
    title: "Patience",
    text: "Not every market movement deserves a trade.",
    d: "M10 34 V42 M22 32 V44 M34 34 V42 M46 33 V43 M58 8 V54",
  },
];

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative overflow-x-clip py-24 lg:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] top-[20%] h-[55vh] w-[55vh] rounded-full bg-gold/[0.06] blur-[150px]"
      />

      <div className="container-premium relative">
        <Reveal>
          <Eyebrow>Trading Philosophy</Eyebrow>
        </Reveal>
        <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.015em] text-ink">
          <MaskLine>Four principles.</MaskLine>
          <MaskLine delay={0.1} className="text-shimmer italic">
            One process.
          </MaskLine>
        </h2>

        <div className="mt-16 border-b border-line lg:mt-24">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.05}>
              <div className="group relative grid items-center gap-3 border-t border-line py-10 md:grid-cols-[90px_1.1fr_1fr_72px] md:gap-10 md:py-14">
                <span className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" />
                <span className="text-sm tracking-[0.3em] text-gold">
                  {p.n}
                </span>
                <h3 className="font-display text-5xl font-medium leading-none text-ink transition-all duration-500 group-hover:translate-x-3 group-hover:text-champagne md:text-7xl">
                  {p.title}
                </h3>
                <p className="max-w-sm text-[0.95rem] leading-7 text-muted transition-colors duration-500 group-hover:text-ink/80">
                  {p.text}
                </p>
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden
                  className="hidden h-14 w-14 justify-self-end text-gold/60 transition-colors duration-500 group-hover:text-champagne md:block"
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
                      delay: 0.3 + i * 0.1,
                    }}
                  />
                </svg>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
