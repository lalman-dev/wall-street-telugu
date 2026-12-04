"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";

const ITEMS: [string, string][] = [
  ["Never traded before", "ఇప్పటివరకు ట్రేడింగ్ చేయలేదు"],
  [
    "Lost money trading without a plan",
    "ప్లాన్ లేకుండా ట్రేడ్ చేసి నష్టపోయారు",
  ],
  [
    "Want to learn from a real trader, live",
    "నిజమైన ట్రేడర్ దగ్గర లైవ్‌గా నేర్చుకోవాలనుకుంటున్నారు",
  ],
];

export default function WhoFor() {
  const { t } = useLang();
  return (
    <section className="relative border-b border-line py-16 lg:py-24">
      <div className="container-premium">
        <Reveal>
          <h2 className="font-display text-[clamp(1.8rem,4vw,3.2rem)] font-medium leading-tight text-ink">
            {t("This is for you if you…", "మీరు ఇలాంటి వారైతే, ఇది మీ కోసం…")}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {ITEMS.map((x, i) => (
            <Reveal
              key={x[0]}
              delay={i * 0.1}
              className="border border-gold/40 bg-gold/[0.05] p-7 transition-colors duration-500 hover:bg-gold/10"
            >
              <span aria-hidden className="text-gold">
                ✓
              </span>
              <p className="mt-3 font-display text-2xl leading-snug text-champagne">
                {t(...x)}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
