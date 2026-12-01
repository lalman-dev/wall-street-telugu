// ─────────────────────────────────────────────────────────────
// Central site config. Real links are set; TODO items are placeholders.
// ─────────────────────────────────────────────────────────────

export const YOUTUBE_URL = "https://youtube.com/@wallstreet_telugu1";
export const TELEGRAM_URL = "https://t.me/+lugnh0D181NjYmY1";
// Channel ID read from the channel's public page. The "UU…" playlist is YouTube's
// automatic list of every public upload, so the embedded player always shows his
// real, latest videos with no video IDs needed.
export const YOUTUBE_CHANNEL_ID = "UCpZfGA-dpLuBiT_ZyJTrTow";
export const UPLOADS_PLAYLIST = "UU" + YOUTUBE_CHANNEL_ID.slice(2);

export const INSTAGRAM_URL = "https://www.instagram.com/wallstreet_telugu1";

// TODO: replace with the real WhatsApp number (digits only, with country code)
export const WHATSAPP_NUMBER = "000000000000";
// TODO: replace with the real broker account-opening (referral) link
export const BROKER_URL = "#support";
// TODO: replace with the real support email
export const SUPPORT_EMAIL = "support@example.com";

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const SOCIALS = [
  { label: "YouTube", href: YOUTUBE_URL },
  { label: "Telegram", href: TELEGRAM_URL },
  { label: "Instagram", href: INSTAGRAM_URL },
];

// Real videos only: { id: "YOUTUBE_VIDEO_ID", title: "Real title" }
export const VIDEOS: { id: string; title: string }[] = [
  // TODO: replace the title with the video's real title
  { id: "0qh0V7S-sV0", title: "How to Connect Copier in Sanorah Markets" },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Performance", href: "#performance" },
  { label: "Services", href: "#services" },
  { label: "Education", href: "#education" },
  { label: "Support", href: "#support" },
];
