# Wall Street Telugu

A premium, institutional-style marketing website for **Wall Street Telugu**, a Dubai-based trading education and community brand. Built as a frontend assignment against the brief for `wallstreettelugu.com`.

**Live demo:** https://wall-street-telugu1.vercel.app
**Repository:** https://github.com/lalman-dev/wall-street-telugu

The goal of the build: a visitor can discover the brand, judge its credibility, understand every service, and start their preferred joining process without any outside help, in an interface that feels like a private bank rather than a typical trading-channel page.

---

## Highlights

- **Scroll-driven 3D market scene.** A WebGL candlestick "city" (Three.js) that morphs through four chapters as you scroll: _Noise → Strategy → Discipline → Risk_. It falls back to a static gradient if WebGL is unavailable.
- **Cinematic hero.** Masked headline reveal, parallax portrait, cursor spotlight, live-updating demo price chip, and an animated trade-setup overlay (Target / Entry / Stop Loss / Risk 1:2).
- **Interactive performance dashboard.** Account-growth chart with 1M / 3M / 6M / 1Y ranges and hover tooltip, monthly returns, drawdown and win-rate stats, and a timestamped trade log that shows losses next to wins.
- **Guided joining flows.** Tabbed step-by-step journeys for **VIP Trading** and **Copy Trading**, each with a clear CTA.
- **Full lead-generation set.** Per-service CTAs, enquiry form with validation, floating WhatsApp button, FAQ, and a dedicated support section.
- **Social integration.** YouTube (live sessions and an embedded video player), Telegram (free community and VIP), and Instagram, each with a direct join button.
- **Luxury detailing.** Custom gold cursor (desktop only), scroll-progress bar, film grain, metallic gold text, bilingual branding in English and Telugu.
- **Compliance-first copy.** Risk disclosures, "historical results" labelling, referral-link disclosure, and every placeholder visibly marked as `SAMPLE` or `DEMO`.

## Brief coverage

| Requirement                                      | Where                             |
| ------------------------------------------------ | --------------------------------- |
| Professional introduction and personal branding  | `Hero`, `About`                   |
| 8,000+ Telegram members, live NY-session trading | `Credibility`, `Testimonials`     |
| Historical P&L and trade execution proof         | `Performance` (sample statements) |
| Timestamped setups with real outcomes            | `Performance` (trade log)         |
| Testimonials, photos, community experiences      | `Testimonials`                    |
| YouTube, Telegram, Instagram with join buttons   | `Platforms`                       |
| Four services and joining processes              | `Services`                        |
| Interactive performance charts                   | `Performance`                     |
| Education library                                | `Education`                       |
| Enquiry form, floating WhatsApp, support section | `Support`, `FloatingWhatsApp`     |
| Risk disclosure and performance transparency     | `Performance`, `Footer`           |
| Responsive mobile and desktop experience         | All sections                      |

## Tech stack

| Area       | Choice                                                                                               |
| ---------- | ---------------------------------------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router) and React 19                                                                 |
| Language   | TypeScript                                                                                           |
| Styling    | Tailwind CSS 4, with design tokens defined in `app/globals.css`                                      |
| Motion     | Framer Motion                                                                                        |
| 3D         | Three.js (client-only, dynamically imported)                                                         |
| Typography | Cormorant Garamond (display), Inter (UI), Noto Serif Telugu (Telugu script), all through `next/font` |
| Hosting    | Vercel                                                                                               |

## Design system

| Token         | Value     | Use                        |
| ------------- | --------- | -------------------------- |
| `--bg`        | `#080909` | Page background            |
| `--surface`   | `#17191a` | Cards and panels           |
| `--gold`      | `#c6a15b` | Primary accent             |
| `--champagne` | `#e1c786` | Highlights, headings, CTAs |
| `--ink`       | `#eae7e0` | Primary text               |
| `--muted`     | `#92918d` | Secondary text             |

Serif display type carries the brand voice, with italic gold emphasis on key phrases. Motion is used deliberately: one orchestrated hero entrance, scroll-linked storytelling, and responses to user actions.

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
  layout.tsx          Fonts, metadata, viewport
  page.tsx            Section composition
  globals.css         Design tokens and shared utilities
components/
  layout/             Navbar, FloatingWhatsApp
  sections/           Hero, Credibility, MarketStory, MarketSnapshot, About,
                      Philosophy, Performance, Services, Platforms,
                      Testimonials, Education, Support, Community, Footer
  three/              MarketScene (WebGL candlestick scene)
  ui/                 Cursor, ScrollProgress, Reveal, ImageSlot, Mocks
lib/
  site.ts             Single source of truth for links and contact details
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

Social URLs (YouTube, Telegram, Instagram) are already set.

## Content to replace before going live

This build is deliberately honest about what is not real yet. Everything below is labelled `SAMPLE` or `DEMO` on screen and should be swapped for verified client material.

- [ ] **P&L, execution and account-summary screenshots** (currently generated mock-ups). Use real statements, with timestamps.
- [ ] **Performance chart, monthly returns and trade log** (currently illustrative demo data in `Performance.tsx`).
- [ ] **Testimonials and community photos**, with permission from each person. Photos go in `public/images/community/1.webp` to `4.webp`.
- [ ] **WhatsApp number, broker referral link and support email** in `lib/site.ts`.
- [ ] **YouTube video list** in `lib/site.ts`, with real titles.
- [ ] **Enquiry form endpoint.** The form validates input but does not yet send anywhere (see the `TODO` in `Support.tsx`). Connect an API route, Formspree, or an email service.
- [ ] **Market snapshot figures** (demo prices) or connect a live market-data API.

## Accessibility and robustness

- Respects `prefers-reduced-motion`; animation durations collapse for users who opt out.
- Custom cursor is enabled only for fine pointers (desktop), never on touch devices.
- Visible keyboard focus states, semantic landmarks, and labelled controls (menu, carousel, tabs, FAQ).
- Mobile navigation locks body scroll and closes on `Esc`.
- WebGL scene degrades gracefully to a static background; images fall back to styled placeholders if a file is missing.

## Notes and trade-offs

This was built to maximise visual impact and storytelling, as the brief asked, rather than to minimise payload. The Three.js scene and scroll animations are the heaviest parts; they are client-only and dynamically imported so the rest of the page renders without them.

## Disclaimer

This site is an educational and marketing website. Trading leveraged products carries a high risk of loss, including loss of all capital. Historical performance shown is not a guarantee of future results. Some links may be referral links through which a commission may be earned. Nothing on the site is financial advice.

---

Built by [Lalman](https://github.com/lalman-dev).
