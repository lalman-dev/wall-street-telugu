// ─────────────────────────────────────────────────────────────
// Central site config. Fill these in as real info becomes available.
// ─────────────────────────────────────────────────────────────

// TODO: replace with the real YouTube channel URL
export const YOUTUBE_URL = "https://www.youtube.com";

// Social links: any entry with an empty href is hidden automatically.
export const SOCIALS = [
  { label: "YouTube", href: YOUTUBE_URL },
  { label: "Instagram", href: "" }, // TODO
  { label: "Telegram", href: "" }, // TODO
  { label: "X", href: "" }, // TODO
];

// Real videos only. Add { id: "YOUTUBE_VIDEO_ID", title: "Real title" }
// and they appear in the Education section automatically.
export const VIDEOS: { id: string; title: string }[] = [];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Market", href: "#market" },
  { label: "Education", href: "#education" },
  { label: "Community", href: "#community" },
];
