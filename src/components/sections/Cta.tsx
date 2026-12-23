import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { MeshBackground } from "@/components/ui/MeshBackground";
import { ACCOUNTS_OPEN } from "@/lib/launch";
import styles from "./Cta.module.css";

export function Cta({ locale = "ar" }: { locale?: Locale }) {
  const { routes, cta: t, locale: l } = getContent(locale);
  return (
    <section className="section">
      <div className="container">
        <div className={styles.cta} data-cta>
          {/* Animated gradient background (shared component in ui/MeshBackground) */}
          <MeshBackground />

          {/* decorative shapes */}
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <span key={n} className={`${styles.dot} ${styles[`dot${n}`]}`} aria-hidden="true" />
          ))}

          <h2 className={styles.title} data-reveal>
            {t.title}
          </h2>
          <p data-reveal>{t.text}</p>
          <div className={styles.actions} data-reveal>
            <Button href={routes.registerClient} variant="light" shape="pill" className={styles.primary} magnetic>
              {t.primary}
              <Icon name={l.arrowDiagonal} />
            </Button>
            <Button href={routes.registerProvider} variant="outline-light" shape="pill" magnetic>
              {t.secondary}
            </Button>
          </div>
          {/* "Already have an account? Log in": hidden until accounts open */}
          {ACCOUNTS_OPEN && (
            <p className={styles.login} data-reveal>
              {t.haveAccount} <Link href={routes.login}>{t.login}</Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}