import type { Locale } from "@/lib/i18n";
import type { LegalDoc } from "@/lib/legal";
import styles from "./LegalPage.module.css";

/**
 * A simple page for legal text (privacy policy): logo, language switch, title and sections.
 * The links are plain <a> tags without a trailing slash, so they open both when clicked and when reloaded on GitHub Pages.
 */
export function LegalPage({ doc, locale, path }: { doc: LegalDoc; locale: Locale; path: string }) {
  const home = locale === "en" ? "/AGENCE/en" : "/AGENCE/";
  const otherHref = locale === "en" ? `/AGENCE${path}` : `/AGENCE/en${path}`;
  const logo = locale === "en" ? "/AGENCE/images/logo-en.png" : "/AGENCE/images/logo.webp";

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <a href={home} className={styles.logo} aria-label={doc.backHome}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="" width={40} height={60} />
        </a>
        <a href={otherHref} className={styles.lang} hrefLang={locale === "en" ? "ar" : "en"} lang={locale === "en" ? "ar" : "en"}>
          {doc.otherLanguage}
        </a>
      </header>

      <main className={styles.main}>
        <h1>{doc.title}</h1>
        <p className={styles.updated}>{doc.updated}</p>
        <p className={styles.intro}>{doc.intro}</p>

        {doc.sections.map((s) => (
          <section key={s.title} className={styles.section}>
            <h2>{s.title}</h2>
            <ul>
              {s.body.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        ))}

        <a href={home} className={styles.back}>
          {doc.backHome}
        </a>
      </main>
    </div>
  );
}