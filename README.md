# Wall Street Telugu

A bold, Telugu-first marketing website for **Wall Street Telugu**, a Dubai-based trading education and community brand. Built as a frontend assignment against the brief for `wallstreettelugu.com`.

**Live demo:** https://wall-street-telugu1.vercel.app
**Repository:** https://github.com/lalman-dev/wall-street-telugu

The goal: someone who knows nothing about trading should understand within seconds what this is, who it is for, and what to do next (join the free Telegram community), while still finding the credibility proof, services and joining steps a serious prospect needs.

---

## What changed in this version

The first version leaned on a scroll-driven 3D scene and a quiet, editorial tone. Based on feedback (the site should be bolder, speak to a Telugu-speaking audience, and make its purpose obvious to a normal visitor), this version:

- **Removed the heavy 3D scene and the four-chapter scroll story** (Three.js is no longer a dependency). Motion is now light Framer Motion fades and a ticker.
- **Added a Telugu-first experience** with an `EN | తెలుగు` toggle and automatic default-language detection.
- **Rewrote the top of the page for clarity and conversion:** a plain-language hero, a "this is for you if…" strip, and a "Start here" section that explains the problem, the approach and a free three-step path.
- **Added a sticky mobile "Join Free Telegram" button.**

## Highlights

- **Telugu-first, bilingual UI.** Every section from the hero to the footer exists in English and Telugu, with trading terms left in English as Telugu speakers actually say them. Browser-language detection picks the default, and a toggle in the header overrides it.
- **Clear purpose in three seconds.** Headline ("Trading isn't gambling. It's strategy."), a plain subline ("Free live trading lessons in Telugu, during the New York session"), proof chips and one dominant call to action.
- **"Start here" journey.** A question-led section ("Why do most beginners lose money?"), three problem-and-fix cards, and a free three-step path: watch live, join Telegram, go further when ready.
- **Live-style trade ticker** under the hero (clearly marked `SAMPLE` until real trades are connected).
- **Interactive performance dashboard.** Account-growth chart with 1M / 3M / 6M / 1Y ranges and hover tooltip, monthly returns, drawdown and win-rate stats, and a timestamped trade log that shows losses next to wins.
- **Guided joining flows.** Tabbed step-by-step journeys for **VIP Trading** and **Copy Trading**, each with a clear CTA.
- **Full lead-generation set.** Per-service CTAs, enquiry form with validation, floating WhatsApp button, sticky mobile join bar, FAQ and a dedicated support section.
- **Social integration.** YouTube (live sessions and an embedded video player), Telegram (free community and VIP) and Instagram, each with a direct join button.
- **Compliance-first copy.** Risk disclosures, "historical results" labelling, referral-link disclosure, and every placeholder visibly marked `SAMPLE` or `DEMO`.

## Brief coverage

| Requirement                                      | Where                                    |
| ------------------------------------------------ | ---------------------------------------- |
| Professional introduction and personal branding  | `Hero`                                   |
| 8,000+ Telegram members, live NY-session trading | `Credibility`, `Hero`, `Testimonials`    |
| Historical P&L and trade execution proof         | `Performance` (sample statements)        |
| Timestamped setups with real outcomes            | `Performance` (trade log), hero ticker   |
| Testimonials, photos, community experiences      | `Testimonials`                           |
| YouTube, Telegram, Instagram with join buttons   | `Platforms`                              |
| Four services and joining processes              | `Services`                               |
| Interactive performance charts                   | `Performance`                            |
| Education library                                | `Education`                              |
| Enquiry form, floating WhatsApp, support section | `Support`, `FloatingWhatsApp`            |
| Risk disclosure and performance transparency     | `Performance`, `Footer`                  |
| Responsive mobile and desktop experience         | All sections, plus `StickyJoin` on phone |
| Audience-fit (Telugu) and clear purpose          | Language system, `WhoFor`, `Journey`     |

## Language system

Two languages: **English** and **Telugu** (a Telugu-first mix that keeps trading terms in English).

**Default language is chosen in this order:**

1. A language the visitor already picked with the toggle (saved in the `wst_lang` cookie).
2. Their browser language: if Telugu appears anywhere in the browser's language list, the site opens in Telugu.
3. Their region (Telangana or Andhra Pradesh), as a fallback. This relies on a Vercel header, so it only works on the deployed site, not on localhost.
4. English.

The `EN | తెలుగు` toggle is always visible in the header, so a wrong guess costs one tap.

**How it is built**

- `lib/lang.ts` holds the detection logic.
- `components/layout/LangShell.tsx` reads the cookie and request headers on the server. It is wrapped in `<Suspense>` in `app/layout.tsx`, which keeps the app compatible with Next.js Cache Components.
- `lib/i18n.tsx` provides `useLang()`. Copy lives next to the markup as pairs: `t("English text", "తెలుగు వచనం")`.
- Telugu typography is handled in `globals.css` (Noto Serif and Sans Telugu, no italics, no wide letter-spacing, which break Telugu conjuncts). Telugu fonts load only when Telugu text is on screen.

**To test detection:** delete the `wst_lang` cookie, then either add Telugu to the top of your browser's language list or run `curl -s -H "Accept-Language: te" http://localhost:3000`.

## Tech stack

| Area       | Choice                                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Cache Components) and React 19                                                                    |
| Language   | TypeScript                                                                                                                |
| Styling    | Tailwind CSS 4, with design tokens defined in `app/globals.css`                                                           |
| Motion     | Framer Motion (subtle fades, tickers, count-ups)                                                                          |
| Typography | Cormorant Garamond (display), Inter (UI), Noto Serif Telugu and Noto Sans Telugu (Telugu script), all through `next/font` |
| Hosting    | Vercel                                                                                                                    |

## Design system

| Token         | Value     | Use                        |
| ------------- | --------- | -------------------------- |
| `--bg`        | `#080909` | Page background            |
| `--surface`   | `#17191a` | Cards and panels           |
| `--gold`      | `#c6a15b` | Primary accent             |
| `--champagne` | `#e1c786` | Highlights, headings, CTAs |
| `--ink`       | `#eae7e0` | Primary text               |
| `--muted`     | `#92918d` | Secondary text             |

Black and gold remains the identity. Display type is larger and louder than the first version, with one dominant gold call to action per screen.

## Getting started

**Requirements:** Node.js 20.9 or newer.

```bash
git clone https://github.com/lalman-dev/wall-street-telugu.git
cd wall-street-telugu
npm install
npm run dev
```

Open http://localhost:3000.

| Script          | Purpose                      |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm start`     | Serve the production build   |
| `npm run lint`  | Run ESLint                   |

## Project structure

```
app/
  layout.tsx          Fonts, metadata, viewport, language shell
  page.tsx            Section composition
  globals.css         Design tokens, shared utilities, Telugu typography rules
components/
  layout/             Navbar, FloatingWhatsApp, StickyJoin, LangShell
  sections/           Hero, Credibility, WhoFor, Journey, Performance, Services,
                      Platforms, Testimonials, Education, Support, Community, Footer
  ui/                 Cursor, ScrollProgress, Reveal, ImageSlot, Mocks, LanguageToggle
lib/
  site.ts             Single source of truth for links and contact details
  lang.ts             Default-language detection
  i18n.tsx            Language provider and useLang() hook
  nav.ts              Bilingual navigation items
public/images/        Portraits, proof screenshots, community photos
```

## Configuration

All outbound links and contact details live in [`lib/site.ts`](lib/site.ts):

```ts
WHATSAPP_NUMBER; // digits only, with country code (e.g. "971501234567")
BROKER_URL; // referral / account-opening link
SUPPORT_EMAIL; // support inbox
VIDEOS; // YouTube video IDs and titles for the Education section
```

Social URLs (YouTube, Telegram, Instagram) are already set. Navigation labels are in `lib/nav.ts`.

## Content to replace before going live

This build is deliberately honest about what is not real yet. Everything below is labelled `SAMPLE` or `DEMO` on screen and should be swapped for verified client material.

- [ ] **P&L, execution and account-summary screenshots** (currently generated mock-ups). Use real statements, with timestamps.
- [ ] **Performance chart, monthly returns and trade log** (illustrative demo data in `Performance.tsx`).
- [ ] **Hero trade ticker** (sample trades in the `MARQUEE` list in `Hero.tsx`).
- [ ] **Testimonials and community photos**, with permission from each person. Photos go in `public/images/community/1.webp` to `4.webp`.
- [ ] **WhatsApp number, broker referral link and support email** in `lib/site.ts`.
- [ ] **YouTube video list** in `lib/site.ts`, with real titles. Embedding must be enabled on the channel for videos to play on the site.
- [ ] **Enquiry form endpoint.** The form validates input but does not yet send anywhere (see the `TODO` in `Support.tsx`). Connect an API route, Formspree or an email service.
- [ ] **Telugu copy review** by a native speaker.
- [ ] **Telugu translation of the remaining detail text:** the performance dashboard labels and table, the FAQ answers, the enquiry form and the education body copy are still in English (their section headings are translated).
- [ ] **Personal story section** (how the trader started and why he trades live), once the real details are available.

## Accessibility and robustness

- Respects `prefers-reduced-motion`; animation durations collapse for users who opt out.
- Custom cursor is enabled only for fine pointers (desktop), never on touch devices.
- Visible keyboard focus states, semantic landmarks, and labelled controls (menu, language toggle, carousel, tabs, FAQ).
- The language toggle is a labelled group with pressed states, and the `<html lang>` attribute follows the active language.
- Mobile navigation locks body scroll and closes on `Esc`; fixed elements respect the iPhone safe area.
- Images fall back to styled placeholders if a file is missing.

## Notes and trade-offs

The first version prioritised visual spectacle (a WebGL scene and scroll-linked storytelling) at the cost of performance and audience fit. This version trades that for clarity and conversion: no Three.js, lighter animation, and copy written for a Telugu-speaking audience. Because detection reads request headers, the page is rendered per request rather than statically cached.

## Disclaimer

This site is an educational and marketing website. Trading leveraged products carries a high risk of loss, including loss of all capital. Historical performance shown is not a guarantee of future results. Some links may be referral links through which a commission may be earned. Nothing on the site is financial advice.

---

Built by [Lalman](https://github.com/lalman-dev).
