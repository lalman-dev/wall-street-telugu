"use client";

import { SOCIALS } from "@/lib/site";
import { NAV } from "@/lib/nav";
import { useLang } from "@/lib/i18n";

const YEAR = 2026;

export default function Footer() {
  const { t } = useLang();
  const socials = SOCIALS.filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg">
      <div className="container-premium pt-20">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center border border-gold/50 font-display text-lg text-champagne">
                W
              </span>
              <span className="text-[0.7rem] font-medium tracking-[0.34em] text-ink">
                WALL STREET <span className="text-gold">TELUGU</span>
              </span>
            </a>
            <p className="mt-6 max-w-xs text-[0.62rem] leading-6 tracking-[0.3em] text-muted">
              {t("TRADING • EDUCATION • MARKET INSIGHTS", "ట్రేడింగ్ • ఎడ్యుకేషన్ • మార్కెట్ ఇన్‌సైట్స్")}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-[0.62rem] tracking-[0.35em] text-gold">
              {t("NAVIGATE", "నావిగేట్")}
            </p>
            <ul className="mt-6 space-y-3">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted transition-colors duration-300 hover:text-champagne"
                  >
                    {t(l.en, l.te)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {socials.length > 0 && (
            <div>
              <p className="text-[0.62rem] tracking-[0.35em] text-gold">
                {t("FOLLOW", "ఫాలో అవ్వండి")}
              </p>
              <ul className="mt-6 space-y-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted transition-colors duration-300 hover:text-champagne"
                    >
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl space-y-3 text-xs leading-6 text-muted">
            <p>
              {t(
                "Trading involves risk. Educational content is provided for informational purposes only and should not be considered financial advice. Always conduct your own research and manage your risk.",
                "ట్రేడింగ్‌లో రిస్క్ ఉంటుంది. ఎడ్యుకేషనల్ కంటెంట్ కేవలం సమాచారం కోసమే; దీన్ని ఆర్థిక సలహాగా భావించవద్దు. మీ స్వంత పరిశోధన చేసి, మీ రిస్క్‌ను నిర్వహించుకోండి.",
              )}
            </p>
            <p>
              {t(
                "Risk disclosure: historical performance shown on this website is not a guarantee or indication of future results. VIP and copy trading services involve substantial risk, including the loss of all invested capital. Some links may be referral links through which a commission may be earned.",
                "రిస్క్ డిస్‌క్లోజర్: ఈ వెబ్‌సైట్‌లో చూపిన గత ఫలితాలు భవిష్యత్ ఫలితాలకు హామీ లేదా సూచన కాదు. VIP, కాపీ ట్రేడింగ్ సేవల్లో పెట్టిన మొత్తం మూలధనాన్ని కోల్పోయే ప్రమాదంతో సహా గణనీయమైన రిస్క్ ఉంటుంది. కొన్ని లింక్‌లు రెఫరల్ లింక్‌లు కావచ్చు, వాటి ద్వారా కమీషన్ రావచ్చు.",
              )}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 text-xs text-muted md:items-end">
            <p>
              © {YEAR} Wall Street Telugu.{" "}
              {t("All rights reserved.", "అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.")}
            </p>
            <a
              href="#home"
              className="tracking-[0.25em] text-gold transition-colors hover:text-champagne"
            >
              {t("BACK TO TOP ↑", "పైకి వెళ్ళండి ↑")}
            </a>
          </div>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none mt-10 select-none whitespace-nowrap text-center font-display text-[clamp(2.5rem,11.5vw,12rem)] leading-[0.85] text-transparent"
        style={{ WebkitTextStroke: "1px rgba(234,231,224,0.09)" }}
      >
        WALL STREET TELUGU
      </p>
    </footer>
  );
}
