import { getContent, type Locale } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { SplitWords } from "@/components/motion/SplitWords";
import { HeroVideo } from "./HeroVideo";
import { InterestForm } from "./InterestForm";
import styles from "./Hero.module.css";

type Props = { locale?: Locale };

export function Hero({ locale = "ar" }: Props) {
  const { hero } = getContent(locale);
  return (
    <section id="home" className={styles.hero} data-hero>
      {/* Background: a light cover image, and the video on computers only */}
      <HeroVideo
        pauseLabel={locale === "en" ? "Pause the background video" : "إيقاف فيديو الخلفية"}
        playLabel={locale === "en" ? "Play the background video" : "تشغيل فيديو الخلفية"}
      />

      <div className={`container ${styles.inner}`}>
        <div className={styles.content} data-hero-content>
          {/* "Launching soon" badge: tells the visitor the platform isn't open yet */}
          <p className={styles.badge} data-hero-item>
            <span className={styles.badgeDot} aria-hidden="true" />
            {hero.badge}
          </p>
          <h1 className={styles.title}>
            <SplitWords text={hero.title} />
          </h1>
          <p className={styles.text} data-hero-item>
            {hero.text}
          </p>
          <div className={styles.actions} data-hero-item>
            {/* Goes to the written steps (#how), so no video play icon */}
            <Button href="#how" variant="light" size="lg" magnetic>
              {hero.secondary}
            </Button>
          </div>
        </div>

        {/* The interest form: beside the title on a computer, under it on a phone.
            Every "register your interest" button lands here (#interest, #interest-client, #interest-provider);
            the -client / -provider spans are the landing points for those links */}
        <div className={styles.formWrap} data-hero-item>
          <span id="interest" className={styles.anchor} aria-hidden="true" />
          <span id="interest-client" className={styles.anchor} aria-hidden="true" />
          <span id="interest-provider" className={styles.anchor} aria-hidden="true" />
          <InterestForm locale={locale} />
        </div>
      </div>
    </section>
  );
}