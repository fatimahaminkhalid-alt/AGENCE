import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { getPrivacy } from "@/lib/legal";

/** Privacy policy page, English: /en/privacy */

export const metadata: Metadata = {
  title: "Privacy policy",
  alternates: { languages: { ar: "/privacy", en: "/en/privacy" } },
};

export default function EnglishPrivacyPage() {
  return <LegalPage doc={getPrivacy("en")} locale="en" path="/privacy" />;
}