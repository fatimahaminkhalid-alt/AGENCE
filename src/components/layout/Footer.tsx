import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";
import { Logo } from "@/components/ui/Logo";
import { ACCOUNTS_OPEN } from "@/lib/launch";
import styles from "./Footer.module.css";

export function Footer({ locale = "ar" }: { locale?: Locale }) {
  const { footer, footerColumns, routes } = getContent(locale);

  // Before launch: remove the account links (log in, create account), and any column left empty ("الحساب")
  const accountLinks: string[] = [routes.login, routes.register, routes.registerClient, routes.registerProvider, routes.forgotPassword];
  const columns = ACCOUNTS_OPEN
    ? footerColumns
    : footerColumns
        .map((col) => ({ ...col, links: col.links.filter((link) => !accountLinks.includes(link.href)) }))
        .filter((col) => col.links.length > 0);
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid} data-stagger>
          <div className={styles.about}>
            <Logo size="lg" locale={locale} />
            <p>{footer.about}</p>
          </div>

          {columns.map((col) => (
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