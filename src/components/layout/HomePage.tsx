import type { Locale } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Ticker } from "@/components/sections/Ticker";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Audiences } from "@/components/sections/Audiences";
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
        <About locale={locale} />
        <Services locale={locale} />
        <HowItWorks locale={locale} />
        <Audiences locale={locale} />
        <Contact locale={locale} />
        <Cta locale={locale} />
      </main>
      <Footer locale={locale} />
      <HomeAnimations />
    </>
  );
}
