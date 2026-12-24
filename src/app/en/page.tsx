import type { Metadata } from "next";
import { SITE_URL, shareMetadata } from "@/lib/site";
import { HomePage } from "@/components/layout/HomePage";

// The home page's address, its other-language version (for search engines), and what a shared link shows
export const metadata: Metadata = {
  ...shareMetadata("en", { path: "/en" }),
  alternates: { canonical: `${SITE_URL}/en`, languages: { ar: `${SITE_URL}/`, en: `${SITE_URL}/en` } },
};

/** The English home page (/en). Same sections as the Arabic page, with the English text */
export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}