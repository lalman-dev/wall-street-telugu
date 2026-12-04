"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";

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

export default function Credibility() {
  const { t } = useLang();

  const stats = [
    {
      key: "members",
      value: <CountUp to={8000} suffix="+" />,
      label: t("Telegram community members", "టెలిగ్రామ్ కమ్యూనిటీ సభ్యులు"),
    },
    {
      key: "live",
      value: (
        <span className="inline-flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
          </span>
          LIVE
        </span>
      ),
      label: t(
        "Trading during the New York session",
        "న్యూయార్క్ సెషన్‌లో ట్రేడింగ్",
      ),
    },
    {
      key: "profits",
      value: "$10K–$67K",
      label: t(
        "Documented profits shared (historical results)",
        "షేర్ చేసిన డాక్యుమెంటెడ్ ప్రాఫిట్స్ (గత ఫలితాలు)",
      ),
    },
    {
      key: "stamped",
      value: t("Timestamped", "టైమ్‌స్టాంప్‌తో"),
      label: t(
        "Trade setups shared with actual outcomes",
        "ట్రేడ్ సెటప్స్ అసలు ఫలితాలతో షేర్ చేయబడతాయి",
      ),
    },
  ];

  return (
    <section
      aria-label={t("Credibility", "విశ్వసనీయత")}
      className="relative border-b border-line bg-bg"
    >
      <div className="container-premium py-14 lg:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-0">
          {stats.map((s, i) => (
            <Reveal
              key={s.key}
              delay={i * 0.1}
              className="lg:border-l lg:border-line lg:px-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <p className="font-display text-[clamp(1.6rem,3.2vw,2.9rem)] leading-tight text-champagne">
                {s.value}
              </p>
              <p className="mt-4 max-w-[16rem] text-[0.65rem] leading-5 tracking-[0.2em] text-muted uppercase">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-[0.6rem] leading-5 tracking-[0.2em] text-muted/80">
          {t(
            "FIGURES PROVIDED BY THE CREATOR. HISTORICAL RESULTS ARE NOT A GUARANTEE OF FUTURE PERFORMANCE.",
            "ఈ గణాంకాలు క్రియేటర్ అందించినవి. గత ఫలితాలు భవిష్యత్ పనితీరుకు హామీ కాదు.",
          )}
        </p>
      </div>
    </section>
  );
}
