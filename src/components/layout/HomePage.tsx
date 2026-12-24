import type { Locale } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Ticker } from "@/components/sections/Ticker";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Contact } from "@/components/sections/Contact";
import { Cta } from "@/components/sections/Cta";
import { HomeAnimations } from "@/components/motion/HomeAnimations";

/**
 * The home page in both languages: it stacks the sections in the same order as the design.
 * app/page.tsx renders it in Arabic, and app/en/page.tsx renders it in English.
 * To reorder or hide a section, edit this list (it changes in both languages).
 */
export function HomePage({ locale = "ar" }: { locale?: Locale }) {
  return (
    <>
      <Header locale={locale} />
      <main>
        <Hero locale={locale} />
        <Ticker locale={locale} />
        {/* After the form: the services, then the two paths (the intro and the "for clients / for providers"
            photos are merged into them, so About and Audiences are no longer shown) */}
        <Services locale={locale} />
        <HowItWorks locale={locale} />
        <Contact locale={locale} />
        <Cta locale={locale} />
      </main>
      <Footer locale={locale} />
      <HomeAnimations />
    </>
  );
}