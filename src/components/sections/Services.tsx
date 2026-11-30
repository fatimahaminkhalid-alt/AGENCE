import { getContent, type Locale } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { SplitWords } from "@/components/motion/SplitWords";
import styles from "./Services.module.css";

export function Services({ locale = "ar" }: { locale?: Locale }) {
  const { routes, services, servicesSection: t, locale: l } = getContent(locale);
  return (
    <section id="services" className="section">
      <div className="container">
        <div className={styles.head}>
          <div>
            <Eyebrow star>{t.eyebrow}</Eyebrow>
            <h2 className="title-lg">
              <SplitWords text={t.title} />
            </h2>
          </div>
          <p className={styles.desc} data-reveal>{t.description}</p>
        </div>

        {/* One card repeats over the data: adding a service in content.ts adds a card here automatically */}
        <div className={styles.grid} data-stagger>
          {services.map((service, i) => (
            <article key={service.title} className={styles.card}>
              <div className={styles.top}>
                <span className={styles.icon}>
                  <Icon name={service.icon} />
                </span>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className={styles.title}>{service.title}</h3>
              <ul className={styles.chips}>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                <li className={styles.more}>{t.more}</li>
              </ul>
            </article>
          ))}
        </div>

        <div data-reveal>
          <Button href={routes.registerClient} shape="pill" magnetic>
            {t.cta}
            <Icon name={l.arrowDiagonal} />
          </Button>
        </div>
      </div>
    </section>
  );
}
