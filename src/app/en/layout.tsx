import type { Metadata } from "next";
import type { ReactNode } from "react";
import { HtmlLang } from "@/components/layout/HtmlLang";
import { SHARE, shareMetadata } from "@/lib/site";

/**
 * The frame of the English pages (everything under /en).
 * The root layout (app/layout.tsx) sets the page to Arabic and right-to-left, so here we switch it to English and left-to-right:
 * 1) A small script switches <html> before the page appears, so it doesn't flash in the wrong direction.
 * 2) HtmlLang keeps it switched while moving between pages, and restores Arabic when leaving.
 * 3) The wrapper div carries lang and dir as well, so the page stays correct even without JavaScript.
 *    (display: contents means it doesn't affect the layout at all)
 */

// Titles, description and the share image for the English pages (everything under /en). Their text is in src/lib/site.ts
// "absolute" stops the Arabic name (from the main layout) being added to the end of the English title.
export const metadata: Metadata = {
  title: {
    absolute: SHARE.en.title,
    template: `%s | ${SHARE.en.siteName}`,
  },
  description: SHARE.en.description,
  ...shareMetadata("en"),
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
