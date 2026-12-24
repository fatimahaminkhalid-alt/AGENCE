import type { Metadata } from "next";

/**
 * The site's address and the text that shows when someone shares a link (WhatsApp, X, LinkedIn…).
 *
 * SITE_URL: where the site is published now (GitHub Pages).
 * When the agence.sa domain is ready and points to the site, change it to "https://agence.sa"
 * (and remove "/AGENCE" from basePath in next.config.ts at the same time).
 */
export const SITE_URL = "https://fatimahaminkhalid-alt.github.io/AGENCE";

/** Pre-launch titles and descriptions, one per language. Change them here when the platform launches. */
export const SHARE = {
  ar: {
    siteName: "ايجنس",
    title: "ايجنس | كل ما يحتاجه مشروعك الإعلامي في مكان واحد",
    description:
      "ايجنس منصة سعودية تربط المستفيدين من الخدمات الإعلامية بالوكالات والمستقلين المتخصصين. نطلق قريباً.",
    image: { url: `${SITE_URL}/opt/og-ar.jpg`, width: 1200, height: 630, alt: "ايجنس: كل ما يحتاجه مشروعك الإعلامي في مكان واحد" },
  },
  en: {
    siteName: "AGENCE",
    title: "AGENCE | Everything your media project needs, in one place",
    description:
      "AGENCE is a Saudi platform that connects people who need media services with specialized agencies and freelancers. Launching soon.",
    image: { url: `${SITE_URL}/opt/og-en.jpg`, width: 1200, height: 630, alt: "AGENCE: everything your media project needs, in one place" },
  },
};

/**
 * What a shared link shows (Open Graph for WhatsApp, LinkedIn… and Twitter/X).
 * - Without a page: for the layouts. No title or address, so an inner page (such as the privacy policy)
 *   shows its own title and not the home page's.
 * - With a page: for the home pages, with their title and address.
 */
export function shareMetadata(locale: "ar" | "en", page?: { path: string }): Pick<Metadata, "openGraph" | "twitter"> {
  const t = SHARE[locale];
  return {
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: [locale === "ar" ? "en_US" : "ar_SA"],
      siteName: t.siteName,
      description: t.description,
      images: [t.image],
      ...(page && { title: t.title, url: `${SITE_URL}${page.path}` }),
    },
    twitter: {
      card: "summary_large_image",
      description: t.description,
      images: [t.image.url],
      ...(page && { title: t.title }),
    },
  };
}