import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { Rubik, Montserrat, Alexandria, Cairo } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { SHARE, SITE_URL, shareMetadata } from "@/lib/site";
import "./globals.css";

/**
 * The frame that wraps every page on the site.
 * Here we set the language and direction, the fonts, and the default metadata.
 */

// next/font downloads the font at build time and serves it from your site, so there's no wait on Google
const rubik = Rubik({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rubik",
  display: "swap",
});

// Alexandria Black: the font of the large "أيجنس" word in the footer (from Figma)
const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["600", "700", "900"], // 600 and 700 for dashboard headings, 900 for the footer word
  variable: "--font-alexandria",
  display: "swap",
});

// Cairo: the dashboard body font (from Figma)
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

// Titles, description and the share image (WhatsApp, X…) for the Arabic pages. Their text is in src/lib/site.ts
export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: SHARE.ar.title,
    template: `%s | ${SHARE.ar.siteName}`,
  },
  description: SHARE.ar.description,
  ...shareMetadata("ar"),
};

export const viewport: Viewport = {
  themeColor: "#2505ED",
  viewportFit: "cover",
};

/**
 * A small script that runs before the page appears: it adds the js-motion class to hide the hero elements
 * until GSAP shows them (no "flash"). It doesn't run for people who turn off motion,
 * and if the animation doesn't start within 3 seconds it removes the class so the content always shows.
 */
const motionScript = `(function(){var d=document.documentElement;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
d.classList.add('js-motion');
setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('js-motion')},3000);})();`;

/**
 * Pages menu (preview tool for the team): shows only while developing on your computer (npm run dev).
 * It never enters the published site (GitHub Pages): neither its button, nor its Alt + P shortcut, nor the demo account details.
 */
const PageSwitcher =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("@/components/dev/PageSwitcher").then((m) => m.PageSwitcher))
    : () => null;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: because the script above changes the html classes before React loads
    <html lang="ar" dir="rtl" className={`${rubik.variable} ${montserrat.variable} ${alexandria.variable} ${cairo.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <SmoothScroll />
        {children}
        <PageSwitcher />
      </body>
    </html>
  );
}
