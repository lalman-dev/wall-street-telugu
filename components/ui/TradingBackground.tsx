"use client";

import { motion } from "framer-motion";

export default function TradingBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Ambient gold light */}
      <div className="absolute right-[-10%] top-[15%] h-[600px] w-[600px] rounded-full bg-gold/[0.07] blur-[140px]" />

      {/* Trading grid */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,164,55,0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,164,55,0.12) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Chart */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        {/* Main chart glow */}
        <path
          d="M0 700 L120 630 L210 680 L330 530 L430 590 L550 420 L660 480 L780 320 L890 400 L1010 250 L1120 340 L1240 180 L1360 260 L1440 130"
          stroke="#D4A437"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.07"
          filter="blur(14px)"
        />

        {/* Main chart line */}
        <motion.path
          d="M0 700 L120 630 L210 680 L330 530 L430 590 L550 420 L660 480 L780 320 L890 400 L1010 250 L1120 340 L1240 180 L1360 260 L1440 130"
          stroke="url(#chartGradient)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.65 }}
          transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Gradient */}
        <defs>
          <linearGradient
            id="chartGradient"
            x1="0"
            y1="900"
            x2="1440"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#8A6A1F" />
            <stop offset="50%" stopColor="#D4A437" />
            <stop offset="100%" stopColor="#F3D27A" />
          </linearGradient>
        </defs>

        {/* Chart nodes */}
        {[
          [330, 530],
          [550, 420],
          [780, 320],
          [1010, 250],
          [1240, 180],
        ].map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r="4"
            fill="#F3D27A"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
            transition={{
              duration: 2.5,
              delay: i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#050505_100%)] opacity-70" />

      {/* Fade the chart behind the text */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-transparent" />
    </div>
  );
}
