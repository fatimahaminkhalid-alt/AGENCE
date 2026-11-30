import type { Metadata } from "next";
import type { ReactNode } from "react";
import { HtmlLang } from "@/components/layout/HtmlLang";

/**
 * The frame of the English pages (everything under /en).
 * The root layout (app/layout.tsx) sets the page to Arabic and right-to-left, so here we switch it to English and left-to-right:
 * 1) A small script switches <html> before the page appears, so it doesn't flash in the wrong direction.
 * 2) HtmlLang keeps it switched while moving between pages, and restores Arabic when leaving.
 * 3) The wrapper div carries lang and dir as well, so the page stays correct even without JavaScript.
 *    (display: contents means it doesn't affect the layout at all)
 */

export const metadata: Metadata = {
  title: {
    default: "AGENCE | Everything your media project needs, in one place",
    template: "%s | AGENCE",
  },
  description:
    "AGENCE is a Saudi platform that connects people who need media services with specialized agencies and freelancers. Post your request, receive offers, and compare them to choose the right provider for your project.",
  openGraph: { type: "website", locale: "en_US", siteName: "AGENCE" },
  // Tells search engines that this page is the English version of the Arabic home page
  alternates: { canonical: "/en/", languages: { ar: "/", en: "/en/" } },
};

const setDirection = `document.documentElement.lang="en";document.documentElement.dir="ltr";`;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: setDirection }} />
      <HtmlLang lang="en" dir="ltr" />
      <div lang="en" dir="ltr" style={{ display: "contents" }}>
        {children}
      </div>
    </>
  );
}
