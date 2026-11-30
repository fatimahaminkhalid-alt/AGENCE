import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";
import { Logo } from "@/components/ui/Logo";
import styles from "./Footer.module.css";

export function Footer({ locale = "ar" }: { locale?: Locale }) {
  const { footer, footerColumns } = getContent(locale);
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid} data-stagger>
          <div className={styles.about}>
            <Logo size="lg" locale={locale} />
            <p>{footer.about}</p>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.title} className={styles.col} aria-label={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className={styles.copy}>{footer.rights.replace("{year}", String(year))}</p>
      </div>

      <div className={styles.wordmark} aria-hidden="true" data-wordmark>
        <span>{footer.wordmark}</span>
      </div>
    </footer>
  );
}
