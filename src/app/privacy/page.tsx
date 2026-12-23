import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { getPrivacy } from "@/lib/legal";

/** Privacy policy page, Arabic: /privacy */

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  alternates: { languages: { ar: "/privacy", en: "/en/privacy" } },
};

export default function PrivacyPage() {
  return <LegalPage doc={getPrivacy("ar")} locale="ar" path="/privacy" />;
}