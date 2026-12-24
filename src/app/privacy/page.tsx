import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { getPrivacy } from "@/lib/legal";
import { SITE_URL } from "@/lib/site";

/** Privacy policy page, Arabic: /privacy */

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  alternates: { languages: { ar: `${SITE_URL}/privacy`, en: `${SITE_URL}/en/privacy` } },
};

export default function PrivacyPage() {
  return <LegalPage doc={getPrivacy("ar")} locale="ar" path="/privacy" />;
}