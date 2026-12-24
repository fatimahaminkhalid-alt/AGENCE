import type { Metadata } from "next";
import { SITE_URL, shareMetadata } from "@/lib/site";
import { HomePage } from "@/components/layout/HomePage";

// The home page's address, its other-language version (for search engines), and what a shared link shows
export const metadata: Metadata = {
  ...shareMetadata("ar", { path: "/" }),
  alternates: { canonical: `${SITE_URL}/`, languages: { ar: `${SITE_URL}/`, en: `${SITE_URL}/en` } },
};

/** The Arabic home page (/). The sections are in components/layout/HomePage.tsx */
export default function ArabicHomePage() {
  return <HomePage locale="ar" />;
}