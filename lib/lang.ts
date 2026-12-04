export type Lang = "en" | "te";

export const LANG_COOKIE = "wst_lang";

// ISO 3166-2:IN codes for Telangana (TG, formerly TS) and Andhra Pradesh (AP)
const TELUGU_REGIONS = new Set(["TG", "TS", "AP"]);

export function isLang(v: unknown): v is Lang {
  return v === "en" || v === "te";
}

/**
 * Picks the default language for a visitor, in this order:
 * 1. a language they chose before (cookie)
 * 2. their browser language (Accept-Language lists Telugu)
 * 3. their region (Telangana / Andhra Pradesh), as a fallback
 * 4. English
 */
export function detectLang(opts: {
  cookie?: string | null;
  acceptLanguage?: string | null;
  region?: string | null;
  country?: string | null;
}): Lang {
  if (isLang(opts.cookie)) return opts.cookie;

  if (opts.acceptLanguage) {
    const tags = opts.acceptLanguage
      .split(",")
      .map((s) => s.trim().split(";")[0].toLowerCase());
    if (tags.some((t) => t === "te" || t.startsWith("te-"))) return "te";
  }

  if (
    opts.country?.toUpperCase() === "IN" &&
    opts.region &&
    TELUGU_REGIONS.has(opts.region.toUpperCase())
  ) {
    return "te";
  }

  return "en";
}
