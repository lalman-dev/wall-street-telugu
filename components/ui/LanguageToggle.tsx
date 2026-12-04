"use client";

import { useLang } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";

export default function LanguageToggle({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const { lang, setLang } = useLang();

  const option = (l: Lang, label: string, name: string) => (
    <button
      type="button"
      lang={l}
      aria-pressed={lang === l}
      aria-label={name}
      onClick={() => setLang(l)}
      className={`px-3 py-1.5 text-[0.68rem] leading-none transition-colors duration-300 ${
        lang === l ? "bg-gold text-bg" : "text-muted hover:text-ink"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex border border-gold/40 ${className}`}
    >
      {option("en", "EN", "English")}
      {option("te", compact ? "తె" : "తెలుగు", "తెలుగు")}
    </div>
  );
}
