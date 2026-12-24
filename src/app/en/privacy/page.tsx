import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { getPrivacy } from "@/lib/legal";
import { SITE_URL } from "@/lib/site";

/** Privacy policy page, English: /en/privacy */

export const metadata: Metadata = {
  title: "Privacy policy",
  alternates: { languages: { ar: `${SITE_URL}/privacy`, en: `${SITE_URL}/en/privacy` } },
};

export default function EnglishPrivacyPage() {
  return <LegalPage doc={getPrivacy("en")} locale="en" path="/privacy" />;
}