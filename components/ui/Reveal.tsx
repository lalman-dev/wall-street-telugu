"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** One headline line that slides up from behind a mask when scrolled into view */
export function MaskLine({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // Observe the outer (unclipped) wrapper, not the translated inner text
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <span ref={ref} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
      <motion.span
        initial={{ y: "115%" }}
        animate={{ y: inView ? "0%" : "115%" }}
        transition={{ duration: 1.1, ease: EASE, delay }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="h-px w-10 bg-gold" />
      <p className="text-[0.68rem] font-medium uppercase tracking-[0.38em] text-gold">
        {children}
      </p>
    </div>
  );
}
