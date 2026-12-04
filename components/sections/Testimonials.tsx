"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";
import ImageSlot from "@/components/ui/ImageSlot";
import { useLang } from "@/lib/i18n";
import { Avatar, MockChat, MockLive, MockMembers, MockSkyline } from "@/components/ui/Mocks";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// SAMPLE CONTENT: replace with real, permissioned testimonials.
type L = [string, string];
const QUOTES: { q: L; n: L; r: L }[] = [
  {
    q: [
      "The live sessions made risk management finally make sense to me.",
      "లైవ్ సెషన్స్ వల్ల రిస్క్ మేనేజ్‌మెంట్ చివరికి నాకు అర్థమైంది.",
    ],
    n: ["Community member", "కమ్యూనిటీ సభ్యుడు"],
    r: ["Sample testimonial", "శాంపిల్ టెస్టిమోనియల్"],
  },
  {
    q: [
      "Clear explanations, no hype. I understand why a setup is taken, not just what to click.",
      "క్లియర్ వివరణ, హైప్ లేదు. సెటప్ ఎందుకు తీసుకుంటారో అర్థమైంది, ఏం క్లిక్ చేయాలో మాత్రమే కాదు.",
    ],
    n: ["Community member", "కమ్యూనిటీ సభ్యుడు"],
    r: ["Sample testimonial", "శాంపిల్ టెస్టిమోనియల్"],
  },
  {
    q: [
      "The free community was the perfect place to start learning before going further.",
      "ఇంకా ముందుకు వెళ్లే ముందు నేర్చుకోవడానికి ఉచిత కమ్యూనిటీ సరైన చోటు.",
    ],
    n: ["Community member", "కమ్యూనిటీ సభ్యుడు"],
    r: ["Sample testimonial", "శాంపిల్ టెస్టిమోనియల్"],
  },
  {
    q: [
      "Seeing wins and losses discussed openly is what built my trust.",
      "లాభాలు, నష్టాలు రెండూ ఓపెన్‌గా చర్చించడం చూసి నాకు నమ్మకం కలిగింది.",
    ],
    n: ["Community member", "కమ్యూనిటీ సభ్యుడు"],
    r: ["Sample testimonial", "శాంపిల్ టెస్టిమోనియల్"],
  },
];

const PHOTOS = [
  { n: 1, mock: <MockChat /> },
  { n: 2, mock: <MockLive /> },
  { n: 3, mock: <MockMembers /> },
  { n: 4, mock: <MockSkyline /> },
];

export default function Testimonials() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % QUOTES.length), 7000);
    return () => window.clearInterval(id);
  }, [paused]);

  const q = QUOTES[i];

  return (
    <section id="testimonials" className="relative border-t border-line bg-bg-2/50 py-24 lg:py-36">
      <div className="container-premium">
        <Reveal><Eyebrow>{t("Community Voices", "కమ్యూనిటీ వాయిస్‌లు")}</Eyebrow></Reveal>
        <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.015em] text-ink">
          <MaskLine>{t("What the community", "కమ్యూనిటీ")}</MaskLine>
          <MaskLine delay={0.1} className="text-shimmer italic">{t("says.", "ఏమంటోంది.")}</MaskLine>
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <span aria-hidden className="block font-display text-8xl leading-none text-gold/50">&ldquo;</span>
            <div className="min-h-[13rem]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={i}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <blockquote className="font-display text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.25] text-ink">{t(...q.q)}</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <Avatar i={i} />
                    <span>
                      <span className="block text-sm text-ink">{t(...q.n)}</span>
                      <span className="block text-[0.58rem] tracking-[0.3em] text-gold">{t(...q.r).toUpperCase()}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <button type="button" aria-label={t("Previous", "ముందుది")} onClick={() => setI((v) => (v - 1 + QUOTES.length) % QUOTES.length)} className="grid h-11 w-11 place-items-center border border-line text-ink transition-colors hover:border-gold hover:text-champagne">←</button>
              <button type="button" aria-label={t("Next", "తదుపరిది")} onClick={() => setI((v) => (v + 1) % QUOTES.length)} className="grid h-11 w-11 place-items-center border border-line text-ink transition-colors hover:border-gold hover:text-champagne">→</button>
              <div className="flex gap-2">
                {QUOTES.map((_, k) => (
                  <button key={k} type="button" aria-label={`${t("Testimonial", "టెస్టిమోనియల్")} ${k + 1}`} onClick={() => setI(k)} className={`h-px transition-all duration-500 ${k === i ? "w-10 bg-gold" : "w-5 bg-white/20"}`} />
                ))}
              </div>
            </div>
            <p className="mt-8 text-[0.58rem] tracking-[0.25em] text-muted">{t("SAMPLE CONTENT · REPLACE WITH REAL, PERMISSIONED TESTIMONIALS", "శాంపిల్ కంటెంట్ · నిజమైన టెస్టిమోనియల్స్‌తో మార్చాలి")}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {PHOTOS.map((p, k) => (
              <Reveal key={p.n} delay={k * 0.08} className={k % 2 ? "mt-8" : ""}>
                <ImageSlot src={`/images/community/${p.n}.webp`} alt={t("Community moment", "కమ్యూనిటీ క్షణం")} label={t("COMMUNITY PHOTO", "కమ్యూనిటీ ఫోటో")} fallback={p.mock} className="aspect-[4/5] border border-line" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}