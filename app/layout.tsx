import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Inter,
  Noto_Sans_Telugu,
  Noto_Serif_Telugu,
} from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import LangShell from "@/components/layout/LangShell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Telugu fonts only download when Telugu text is actually on screen.
const notoSerifTelugu = Noto_Serif_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600"],
  variable: "--font-noto-telugu",
  display: "swap",
  preload: false,
});

const notoSansTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600"],
  variable: "--font-noto-sans-telugu",
  display: "swap",
  preload: false,
});

const SITE_URL = "https://wall-street-telugu1.vercel.app";
const TITLE = "Wall Street Telugu | Trade With Strategy";
const DESCRIPTION =
  "Trade with strategy. Grow with discipline. Trading education, market insights and mindset from Wall Street Telugu.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Wall Street Telugu",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#080909",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${inter.variable} ${notoSerifTelugu.variable} ${notoSansTelugu.variable} bg-bg font-sans`}
      >
        <Suspense fallback={<div className="min-h-screen bg-bg" />}>
          <LangShell>{children}</LangShell>
        </Suspense>
      </body>
    </html>
  );
}
