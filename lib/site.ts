export const YOUTUBE_URL = "https://youtube.com/@wallstreet_telugu1";
export const TELEGRAM_URL = "https://t.me/+lugnh0D181NjYmY1";
export const YOUTUBE_CHANNEL_ID = "UCpZfGA-dpLuBiT_ZyJTrTow";
export const UPLOADS_PLAYLIST = "UU" + YOUTUBE_CHANNEL_ID.slice(2);

export const INSTAGRAM_URL = "https://www.instagram.com/wallstreet_telugu1";

export const WHATSAPP_NUMBER = "000000000000";
export const BROKER_URL = "https://www.wallstreettelugu.com/";
export const SUPPORT_EMAIL = "contact@wallstreettelugu.com";

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const SOCIALS = [
  { label: "YouTube", href: YOUTUBE_URL },
  { label: "Telegram", href: TELEGRAM_URL },
  { label: "Instagram", href: INSTAGRAM_URL },
];

export const VIDEOS: { id: string; title: string }[] = [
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
