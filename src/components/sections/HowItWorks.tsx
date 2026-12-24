import { getContent, type Locale } from "@/lib/i18n";
import { responsiveImage } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { SplitWords } from "@/components/motion/SplitWords";
import styles from "./HowItWorks.module.css";

/**
 * How AGENCE works: a short introduction, the two paths (client and provider), each with its photo, a line
 * about who it is for, and its three steps, then a closing button back to the interest form.
 * It brings together what used to be three sections (About, the paths, and "for clients / for providers").
 */
export function HowItWorks({ locale = "ar" }: { locale?: Locale }) {
  const { paths, howSection: t, routes, locale: l } = getContent(locale);
  return (
    <section id="how" className="section section--tint">
      <div className="container">
        <Eyebrow star>{t.eyebrow}</Eyebrow>
        <h2 className={`title-lg ${styles.heading}`}>
          <SplitWords text={t.title} />
        </h2>
        <p className={styles.intro} data-reveal>
          {t.intro}
        </p>

        <div className={styles.grid} data-stagger>
          {paths.map((path) => {
            const blue = path.variant === "blue";
            return (
              <article key={path.title} className={`${styles.card} ${blue ? styles.blue : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  {...responsiveImage(path.image.src)}
                  alt={path.image.alt}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  decoding="async"
                  className={styles.img}
                />
                <span className={styles.badge}>{path.badge}</span>
                <h3 className={styles.title}>{path.title}</h3>
                <p className={styles.lead}>{path.lead}</p>

                {/* <ol> because order matters here: step 1 then 2 then 3 */}
                <ol className={styles.steps} data-steps>
                  {path.steps.map((step) => (
                    <li key={step.title}>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </li>
                  ))}
                </ol>

                <Button href={path.cta.href} variant={blue ? "light" : "primary"} shape="pill" className={styles.cta}>
                  {path.cta.label}
                  <Icon name={l.arrowDiagonal} />
                </Button>
              </article>
            );
          })}
        </div>

        {/* Closing: back to the form in the hero */}
        <div className={styles.closing} data-reveal>
          <p>{t.closing}</p>
          <Button href={routes.interest} variant="accent" shape="pill" className={styles.closingBtn}>
            {t.closingCta}
            <Icon name={l.arrowDiagonal} />
          </Button>
        </div>
      </div>
    </section>
  );
}