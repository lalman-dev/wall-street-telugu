"use client";

import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";
import { TELEGRAM_URL, YOUTUBE_URL } from "@/lib/site";
import { useLang } from "@/lib/i18n";

type L = [string, string];

const CARDS: { problem: L; fix: L }[] = [
  {
    problem: ["Trading on a hunch", "ఊహతో ట్రేడ్ చేయడం"],
    fix: [
      "Every setup comes with a reason, an entry, a stop loss and a target.",
      "ప్రతి సెటప్‌కి ఒక కారణం, ఎంట్రీ, స్టాప్ లాస్, టార్గెట్ ఉంటాయి.",
    ],
  },
  {
    problem: ["Letting emotions decide", "భయం, ఆశతో నిర్ణయాలు"],
    fix: [
      "The plan is set before the trade, so fear and greed don’t make the call.",
      "ట్రేడ్ ముందే ప్లాన్ ఫిక్స్ అవుతుంది, కాబట్టి భయం, అత్యాశ నిర్ణయం తీసుకోవు.",
    ],
  },
  {
    problem: ["Learning alone", "ఒంటరిగా నేర్చుకోవడం"],
    fix: [
      "Watch live in the New York session and ask questions in the community.",
      "న్యూయార్క్ సెషన్‌లో లైవ్‌గా చూడండి, కమ్యూనిటీలో ప్రశ్నలు అడగండి.",
    ],
  },
];

const STEPS: {
  title: L;
  text: L;
  link: L;
  href: string;
  external: boolean;
}[] = [
  {
    title: ["Watch a live session", "ఒక లైవ్ సెషన్ చూడండి"],
    text: [
      "See how a setup is planned and managed. No account needed.",
      "సెటప్ ఎలా ప్లాన్ చేసి, ఎలా మేనేజ్ చేస్తారో చూడండి. అకౌంట్ అవసరం లేదు.",
    ],
    link: ["Watch live", "లైవ్ చూడండి"],
    href: YOUTUBE_URL,
    external: true,
  },
  {
    title: ["Join the free Telegram", "ఉచిత టెలిగ్రామ్‌లో చేరండి"],
    text: [
      "Get market updates and join the discussion.",
      "మార్కెట్ అప్‌డేట్స్ పొందండి, చర్చల్లో పాల్గొనండి.",
    ],
    link: ["Join free", "ఉచితంగా చేరండి"],
    href: TELEGRAM_URL,
    external: true,
  },
  {
    title: ["Go further when you’re ready", "సిద్ధంగా ఉన్నప్పుడు ముందుకు వెళ్లండి"],
    text: [
      "VIP setups or copy trading, only when you choose to.",
      "VIP సెటప్స్ లేదా కాపీ ట్రేడింగ్, మీరు కోరుకున్నప్పుడే.",
    ],
    link: ["See services", "సేవలు చూడండి"],
    href: "#services",
    external: false,
  },
];

const linkClass =
  "inline-block border-b border-gold/50 pb-0.5 text-[0.65rem] uppercase tracking-[0.22em] text-champagne transition-colors hover:border-champagne";

export default function Journey() {
  const { t } = useLang();

  return (
    <section
      id="start"
      className="relative overflow-x-clip border-b border-line py-24 lg:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] top-[8%] h-[50vh] w-[50vh] rounded-full bg-gold/[0.06] blur-[150px]"
      />
      <div className="container-premium relative">
        <Reveal>
          <Eyebrow>{t("Start here", "ఇక్కడ మొదలు పెట్టండి")}</Eyebrow>
        </Reveal>
        <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.015em] text-ink">
          <MaskLine>
            {t("Why do most beginners", "చాలా మంది బిగినర్స్")}
          </MaskLine>
          <MaskLine delay={0.1} className="text-shimmer italic">
            {t("lose money?", "ఎందుకు నష్టపోతారు?")}
          </MaskLine>
        </h2>
        <Reveal delay={0.15} className="mt-6 max-w-xl">
          <p className="text-[1rem] leading-8 text-muted">
            {t(
              "Not because trading is impossible. Because they trade without a plan. Here, you watch how it’s done properly, live.",
              "ట్రేడింగ్ కష్టం కాబట్టి కాదు. ప్లాన్ లేకుండా ట్రేడ్ చేయడం వల్ల. ఇక్కడ సరైన పద్ధతిలో ట్రేడింగ్ ఎలా చేస్తారో లైవ్‌గా చూడొచ్చు.",
            )}
          </p>
        </Reveal>

        <div className="mt-14 grid border-l border-t border-line md:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal
              key={c.problem[0]}
              delay={i * 0.1}
              className="border-b border-r border-line p-8 lg:p-10"
            >
              <p className="flex items-center gap-3 text-sm text-muted">
                <span aria-hidden className="text-[#c0605c]">
                  ✕
                </span>
                {t(...c.problem)}
              </p>
              <p className="mt-5 flex gap-3 font-display text-2xl leading-snug text-ink">
                <span aria-hidden className="mt-1 text-base text-gold">
                  ✓
                </span>
                {t(...c.fix)}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-24">
          <Reveal>
            <Eyebrow>{t("Your first 3 steps", "మీ మొదటి 3 స్టెప్స్")}</Eyebrow>
          </Reveal>
          <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <Reveal key={s.title[0]} delay={i * 0.12} className="relative">
                <span
                  aria-hidden
                  className="font-display text-6xl leading-none text-transparent"
                  style={{ WebkitTextStroke: "1px rgba(198,161,91,0.45)" }}
                >
                  0{i + 1}
                </span>
                <h3 className="mt-5 font-display text-2xl text-ink md:text-3xl">
                  {t(...s.title)}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-7 text-muted">
                  {t(...s.text)}
                </p>
                <a
                  href={s.href}
                  {...(s.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={`${linkClass} mt-5`}
                >
                  {t(...s.link)} {s.external ? "↗" : "↓"}
                </a>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1} className="mt-16">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine group relative inline-flex items-center gap-3 overflow-hidden bg-linear-to-b from-champagne to-gold px-9 py-5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-bg transition-transform duration-500 hover:-translate-y-0.5"
          >
            {t("Join Free Telegram", "ఉచిత టెలిగ్రామ్‌లో చేరండి")}
            <svg
              width="16"
              height="10"
              viewBox="0 0 16 10"
              fill="none"
              aria-hidden
              className="transition-transform duration-500 group-hover:translate-x-1"
            >
              <path
                d="M0 5h14M10 1l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </a>
          <p className="mt-5 max-w-md text-xs leading-6 text-muted">
            {t(
              "Trading carries risk. This is educational content, not financial advice.",
              "ట్రేడింగ్‌లో రిస్క్ ఉంటుంది. ఇది ఎడ్యుకేషనల్ కంటెంట్, ఆర్థిక సలహా కాదు.",
            )}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
