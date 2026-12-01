"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Gold ring that follows the pointer and grows over interactive elements (desktop only). */
export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 420, damping: 38, mass: 0.4 });
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as Element | null;
      setHover(
        !!t?.closest("a,button,[role='tab'],input,select,textarea,label"),
      );
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[95] hidden md:block"
      >
        <motion.div
          animate={{
            scale: hover ? 1.9 : 1,
            backgroundColor: hover
              ? "rgba(198,161,91,0.12)"
              : "rgba(198,161,91,0)",
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="-translate-x-1/2 -translate-y-1/2 h-9 w-9 rounded-full border border-gold/60"
        />
      </motion.div>
      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[95] hidden md:block"
      >
        <span className="block h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne" />
      </motion.div>
    </>
  );
}
