"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";
import { BROKER_URL, TELEGRAM_URL, waLink } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type L = [string, string];
type FlowKey = "vip" | "copy";
type Flow = {
  label: L;
  badge: L;
  steps: { t: L; d: L; link?: { label: L; href: string } }[];
  cta: L;
  msg: L;
};

const OPEN_ACCOUNT: L = ["Open account", "అకౌంట్ తెరవండి"];

const FLOWS: Record<FlowKey, Flow> = {
  vip: {
    label: ["VIP Trading", "VIP ట్రేడింగ్"],
    badge: [
      "Deposit $300–$500, subject to eligibility",
      "డిపాజిట్ $300–$500 (అర్హతను బట్టి)",
    ],
    steps: [
      {
        t: ["Open a trading account", "ట్రేడింగ్ అకౌంట్ తెరవండి"],
        d: [
          "Open an account using the provided link.",
          "ఇచ్చిన లింక్‌తో అకౌంట్ తెరవండి.",
        ],
        link: { label: OPEN_ACCOUNT, href: BROKER_URL },
      },
      {
        t: ["Verify and fund", "వెరిఫై చేసి ఫండ్ చేయండి"],
        d: [
          "Complete account verification and the required deposit ($300–$500, subject to eligibility).",
          "అకౌంట్ వెరిఫికేషన్ పూర్తి చేసి, అవసరమైన డిపాజిట్ ($300–$500, అర్హతను బట్టి) చేయండి.",
        ],
      },
      {
        t: ["Submit your account details", "మీ అకౌంట్ వివరాలు పంపండి"],
        d: [
          "Send your account details for verification.",
          "వెరిఫికేషన్ కోసం మీ అకౌంట్ వివరాలు పంపండి.",
        ],
      },
      {
        t: ["Receive VIP access", "VIP యాక్సెస్ పొందండి"],
        d: [
          "Get access to the VIP community.",
          "VIP కమ్యూనిటీకి యాక్సెస్ పొందండి.",
        ],
      },
    ],
    cta: ["Join VIP Community", "VIP కమ్యూనిటీలో చేరండి"],
    msg: [
      "Hi, I would like to join the VIP trading community.",
      "హాయ్, నేను VIP ట్రేడింగ్ కమ్యూనిటీలో చేరాలనుకుంటున్నాను.",
    ],
  },
  copy: {
    label: ["Copy Trading", "కాపీ ట్రేడింగ్"],
    badge: [
      "Minimum starting capital $2,000",
      "కనీస ప్రారంభ క్యాపిటల్ $2,000",
    ],
    steps: [
      {
        t: ["Check the minimum capital", "కనీస క్యాపిటల్ చూసుకోండి"],
        d: [
          "Minimum starting capital is $2,000.",
          "కనీస ప్రారంభ క్యాపిటల్ $2,000.",
        ],
      },
      {
        t: ["Open and fund an account", "అకౌంట్ తెరిచి ఫండ్ చేయండి"],
        d: [
          "Open and fund a trading account.",
          "ట్రేడింగ్ అకౌంట్ తెరిచి, ఫండ్ చేయండి.",
        ],
        link: { label: OPEN_ACCOUNT, href: BROKER_URL },
      },
      {
        t: ["Connect your account", "మీ అకౌంట్‌ను కనెక్ట్ చేయండి"],
        d: [
          "Connect your account to the copy trading system.",
          "మీ అకౌంట్‌ను కాపీ ట్రేడింగ్ సిస్టమ్‌కి కనెక్ట్ చేయండి.",
        ],
      },
      {
        t: ["Complete the copy settings", "కాపీ సెట్టింగ్స్ పూర్తి చేయండి"],
        d: [
          "Complete the required copy settings.",
          "అవసరమైన కాపీ సెట్టింగ్స్ పూర్తి చేయండి.",
        ],
      },
      {
        t: [
          "Trades replicate automatically",
          "ట్రేడ్స్ ఆటోమేటిక్‌గా కాపీ అవుతాయి",
        ],
        d: [
          "Trades are automatically replicated in your connected account.",
          "మీ కనెక్ట్ చేసిన అకౌంట్‌లో ట్రేడ్స్ ఆటోమేటిక్‌గా రెప్లికేట్ అవుతాయి.",
        ],
      },
    ],
    cta: ["Start Copy Trading", "కాపీ ట్రేడింగ్ ప్రారంభించండి"],
    msg: [
      "Hi, I would like to start copy trading.",
      "హాయ్, నేను కాపీ ట్రేడింగ్ ప్రారంభించాలనుకుంటున్నాను.",
    ],
  },
};

type Service = {
  title: L;
  text: L;
  includes: L[];
  cta: L;
  kind: "external" | "flow" | "anchor";
  href?: string;
  flow?: FlowKey;
};

const SERVICES: Service[] = [
  {
    title: ["Free Trading Community", "ఉచిత ట్రేడింగ్ కమ్యూనిటీ"],
    text: [
      "Market updates, trading discussions and live sessions.",
      "మార్కెట్ అప్‌డేట్స్, ట్రేడింగ్ చర్చలు, లైవ్ సెషన్స్.",
    ],
    includes: [
      ["Market updates", "మార్కెట్ అప్‌డేట్స్"],
      ["Trading discussions", "ట్రేడింగ్ చర్చలు"],
      ["Live sessions", "లైవ్ సెషన్స్"],
    ],
    cta: ["Join Free Telegram", "ఉచిత టెలిగ్రామ్‌లో చేరండి"],
    kind: "external",
    href: TELEGRAM_URL,
  },
  {
    title: ["VIP Trading", "VIP ట్రేడింగ్"],
    text: [
      "Access to premium trade setups and market analysis.",
      "ప్రీమియం ట్రేడ్ సెటప్స్, మార్కెట్ అనాలిసిస్ యాక్సెస్.",
    ],
    includes: [
      ["Premium trade setups", "ప్రీమియం ట్రేడ్ సెటప్స్"],
      ["Market analysis", "మార్కెట్ అనాలిసిస్"],
      ["VIP community", "VIP కమ్యూనిటీ"],
    ],
    cta: ["Join VIP Community", "VIP కమ్యూనిటీలో చేరండి"],
    kind: "flow",
    flow: "vip",
  },
  {
    title: ["Copy Trading", "కాపీ ట్రేడింగ్"],
    text: [
      "Automatically replicate trades through a connected trading account.",
      "కనెక్ట్ చేసిన ట్రేడింగ్ అకౌంట్‌లో ట్రేడ్స్ ఆటోమేటిక్‌గా రెప్లికేట్ అవుతాయి.",
    ],
    includes: [
      ["Minimum capital $2,000", "కనీస క్యాపిటల్ $2,000"],
      ["Automatic replication", "ఆటోమేటిక్ రెప్లికేషన్"],
      ["Connected account", "కనెక్ట్ చేసిన అకౌంట్"],
    ],
    cta: ["Start Copy Trading", "కాపీ ట్రేడింగ్ ప్రారంభించండి"],
    kind: "flow",
    flow: "copy",
  },
  {
    title: ["Forex Education", "ఫారెక్స్ ఎడ్యుకేషన్"],
    text: [
      "Beginner-to-advanced courses and educational videos.",
      "బిగినర్ నుండి అడ్వాన్స్‌డ్ వరకు కోర్సులు, ఎడ్యుకేషనల్ వీడియోలు.",
    ],
    includes: [
      ["Beginner to advanced", "బిగినర్ నుండి అడ్వాన్స్‌డ్ వరకు"],
      ["Video lessons", "వీడియో పాఠాలు"],
      ["Learning resources", "లెర్నింగ్ రిసోర్సెస్"],
    ],
    cta: ["Learn Forex", "ఫారెక్స్ నేర్చుకోండి"],
    kind: "anchor",
    href: "#education",
  },
];

const ctaClass =
  "group inline-flex items-center gap-3 border-b border-gold/40 pb-1 text-[0.7rem] uppercase tracking-[0.22em] text-champagne transition-colors duration-300 hover:border-champagne";
const Arrow = () => (
  <svg
    width="16"
    height="10"
    viewBox="0 0 16 10"
    fill="none"
    aria-hidden
    className="transition-transform duration-500 group-hover:translate-x-1"
  >
    <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export default function Services() {
  const { t } = useLang();
  const [flow, setFlow] = useState<FlowKey>("vip");
  const [step, setStep] = useState(0);
  const f = FLOWS[flow];

  function pick(k: FlowKey) {
    setFlow(k);
    setStep(0);
  }
  function goJoin(k: FlowKey) {
    pick(k);
    document
      .getElementById("joining")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      id="services"
      className="relative overflow-x-clip py-24 lg:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[10%] top-[10%] h-[55vh] w-[55vh] rounded-full bg-gold/[0.06] blur-[150px]"
      />
      <div className="container-premium relative">
        <Reveal>
          <Eyebrow>{t("Services", "సేవలు")}</Eyebrow>
        </Reveal>
        <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.015em] text-ink">
          <MaskLine>
            {t("Four ways to", "నేర్చుకోవడానికి, ట్రేడ్ చేయడానికి")}
          </MaskLine>
          <MaskLine delay={0.1} className="text-shimmer italic">
            {t("learn and trade.", "నాలుగు మార్గాలు.")}
          </MaskLine>
        </h2>

        <div className="mt-16 grid border-l border-t border-line md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal
              key={s.title[0]}
              delay={(i % 2) * 0.1}
              className="group relative border-b border-r border-line p-8 transition-colors duration-500 hover:bg-white/[0.02] lg:p-12"
            >
              <span className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" />
              <span
                className="font-display text-6xl leading-none text-transparent"
                style={{ WebkitTextStroke: "1px rgba(198,161,91,0.4)" }}
              >
                0{i + 1}
              </span>
              <h3 className="mt-6 font-display text-3xl leading-snug text-ink transition-colors duration-500 group-hover:text-champagne md:text-4xl">
                {t(...s.title)}
              </h3>
              <p className="mt-3 max-w-sm text-[0.95rem] leading-7 text-muted">
                {t(...s.text)}
              </p>
              <ul className="mt-6 space-y-2">
                {s.includes.map((x) => (
                  <li
                    key={x[0]}
                    className="flex items-center gap-3 text-sm text-ink/80"
                  >
                    <span className="h-px w-5 shrink-0 bg-gold" />
                    {t(...x)}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                {s.kind === "flow" ? (
                  <button
                    type="button"
                    onClick={() => goJoin(s.flow!)}
                    className={ctaClass}
                  >
                    {t(...s.cta)}
                    <Arrow />
                  </button>
                ) : (
                  <a
                    href={s.href}
                    {...(s.kind === "external"
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={ctaClass}
                  >
                    {t(...s.cta)}
                    <Arrow />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Joining process */}
        <div
          id="joining"
          className="mt-28 grid gap-14 lg:mt-36 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24"
        >
          <div>
            <Reveal>
              <Eyebrow>{t("How to join", "ఎలా చేరాలి")}</Eyebrow>
            </Reveal>
            <h3 className="mt-6 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.05] text-ink">
              <MaskLine>{t("Pick your path.", "మీ మార్గం ఎంచుకోండి.")}</MaskLine>
              <MaskLine delay={0.1} className="text-shimmer italic">
                {t("Follow the steps.", "స్టెప్స్ ఫాలో అవ్వండి.")}
              </MaskLine>
            </h3>

            <div
              role="tablist"
              aria-label={t("Joining process", "చేరే ప్రక్రియ")}
              className="mt-10 flex border-b border-line"
            >
              {(Object.keys(FLOWS) as FlowKey[]).map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={flow === k}
                  onClick={() => pick(k)}
                  className={`relative px-5 py-3 text-[0.7rem] uppercase tracking-[0.22em] transition-colors duration-300 ${flow === k ? "text-champagne" : "text-muted hover:text-ink"}`}
                >
                  {t(...FLOWS[k].label)}
                  {flow === k && (
                    <motion.span
                      layoutId="flowTab"
                      className="absolute inset-x-0 -bottom-px h-px bg-gold"
                    />
                  )}
                </button>
              ))}
            </div>

            <p className="mt-8 inline-block border border-gold/40 px-4 py-2 text-[0.62rem] tracking-[0.25em] text-gold uppercase">
              {t(...f.badge)}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={waLink(t(...f.msg))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine group relative inline-flex items-center gap-3 overflow-hidden bg-linear-to-b from-champagne to-gold px-8 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-bg transition-transform duration-500 hover:-translate-y-0.5"
              >
                {t(...f.cta)}
                <Arrow />
              </a>
            </div>
            <p className="mt-8 max-w-sm text-xs leading-6 text-muted">
              {t(
                "The account link may be a referral link through which a commission is earned. Capital is at risk and eligibility requirements apply.",
                "ఈ అకౌంట్ లింక్ రెఫరల్ లింక్ కావచ్చు, దీని ద్వారా కమీషన్ వస్తుంది. క్యాపిటల్ రిస్క్‌లో ఉంటుంది, అర్హత నిబంధనలు వర్తిస్తాయి.",
              )}
            </p>
          </div>

          <ol className="relative">
            {f.steps.map((s, i) => {
              const done = step > i;
              const active = step === i;
              return (
                <li
                  key={`${flow}-${i}`}
                  className="grid grid-cols-[2.5rem_1fr] gap-6"
                >
                  <div className="flex flex-col items-center">
                    <button
                      type="button"
                      aria-label={`${t("Step", "స్టెప్")} ${i + 1}`}
                      onClick={() => setStep(i)}
                      className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center border text-xs transition-all duration-500 ${
                        done
                          ? "border-gold bg-gold text-bg"
                          : active
                            ? "border-gold text-champagne"
                            : "border-line text-muted"
                      }`}
                    >
                      {done ? "✓" : i + 1}
                      {active && (
                        <span className="absolute inset-0 animate-ping border border-gold/50" />
                      )}
                    </button>
                    {i < f.steps.length - 1 && (
                      <div className="relative my-1 w-px flex-1 bg-line">
                        <motion.span
                          className="absolute inset-0 origin-top bg-gold"
                          initial={false}
                          animate={{ scaleY: step > i ? 1 : 0 }}
                          transition={{ duration: 0.6, ease: EASE }}
                        />
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(i)}
                    className="pb-10 text-left"
                  >
                    <p
                      className={`font-display text-2xl leading-snug transition-colors duration-500 md:text-3xl ${active || done ? "text-ink" : "text-muted"}`}
                    >
                      {t(...s.t)}
                    </p>
                    <p className="mt-2 max-w-md text-sm leading-7 text-muted">
                      {t(...s.d)}
                    </p>
                    {s.link && active && (
                      <a
                        href={s.link.href}
                        onClick={(e) => e.stopPropagation()}
                        className="mt-4 inline-block border-b border-gold/50 pb-0.5 text-[0.65rem] uppercase tracking-[0.22em] text-champagne"
                      >
                        {t(...s.link.label)} ↗
                      </a>
                    )}
                  </button>
                </li>
              );
            })}
            <li className="pl-16">
              <button
                type="button"
                onClick={() => setStep((v) => Math.min(v + 1, f.steps.length))}
                className="text-[0.65rem] uppercase tracking-[0.25em] text-muted transition-colors hover:text-champagne"
              >
                {step >= f.steps.length
                  ? t("All steps complete ✓", "అన్ని స్టెప్స్ పూర్తి ✓")
                  : t("Next step →", "తదుపరి స్టెప్ →")}
              </button>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
