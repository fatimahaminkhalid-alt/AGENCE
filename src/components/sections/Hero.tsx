import { getContent, type Locale } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SplitWords } from "@/components/motion/SplitWords";
import { HeroVideo } from "./HeroVideo";
import styles from "./Hero.module.css";

type Props = { locale?: Locale };

export function Hero({ locale = "ar" }: Props) {
  const { hero, routes, locale: l } = getContent(locale);
  return (
    <section id="home" className={styles.hero} data-hero>
      {/* Background: a light cover image, and the video on computers only */}
      <HeroVideo
        pauseLabel={locale === "en" ? "Pause the background video" : "إيقاف فيديو الخلفية"}
        playLabel={locale === "en" ? "Play the background video" : "تشغيل فيديو الخلفية"}
      />

      <div className={`container ${styles.inner}`}>
        <div className={styles.content} data-hero-content>
          <h1 className={styles.title}>
            <SplitWords text={hero.title} />
          </h1>
          <p className={styles.text} data-hero-item>
            {hero.text}
          </p>
          <div className={styles.actions} data-hero-item>
            <Button href={routes.registerClient} variant="accent" size="lg" magnetic>
              {hero.primary}
              <Icon name={l.arrow} />
            </Button>
            <Button href="#how" variant="light" size="lg" magnetic>
              {hero.secondary}
              <Icon name="play" className="icon--accent" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}