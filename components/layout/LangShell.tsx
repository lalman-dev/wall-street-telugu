import { cookies, headers } from "next/headers";
import { LanguageProvider } from "@/lib/i18n";
import { LANG_COOKIE, detectLang } from "@/lib/lang";

export default async function LangShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const lang = detectLang({
    cookie: cookieStore.get(LANG_COOKIE)?.value,
    acceptLanguage: headerStore.get("accept-language"),
    region: headerStore.get("x-vercel-ip-country-region"),
    country: headerStore.get("x-vercel-ip-country"),
  });
  return <LanguageProvider initialLang={lang}>{children}</LanguageProvider>;
}
