import { getContent, type Locale } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SplitWords } from "@/components/motion/SplitWords";
import styles from "./Hero.module.css";

type Props = { locale?: Locale };

export function Hero({ locale = "ar" }: Props) {
  const { hero, routes, locale: l } = getContent(locale);
  return (
    <section id="home" className={styles.hero} data-hero>
      <video
        className={styles.bg}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        data-hero-bg
      >
        <source src="/AGENCE/update%20video.mp4" type="video/mp4" />
      </video>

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
