import Link from "next/link";
import { ChevronDown, Mail, Phone } from "lucide-react";
import ui from "./ui.module.css";
import type { Locale } from "@/lib/i18n";
import { getDashText } from "@/lib/dashboard-i18n";
import styles from "./SupportCenter.module.css";

/**
 * Support page content (shared by the beneficiary and the service provider): FAQs + the contact card.
 * The questions use <details>, a built-in browser element that opens and closes
 * by itself without any JavaScript, and works with the keyboard and screen readers.
 */
export type Faq = { q: string; a: string };

export default function SupportCenter({ faqs, locale = "ar" }: { faqs: Faq[]; locale?: Locale }) {
  const t = getDashText(locale).support;
  return (
    <div className={styles.grid}>
      <section className={`${ui.card} ${styles.faq}`} aria-label={t.faqLabel}>
        {faqs.map((f, i) => (
          <details key={f.q} className={styles.item} open={i === 0}>
            <summary className={styles.q}>
              {f.q}
              <ChevronDown size={20} aria-hidden className={styles.chevron} />
            </summary>
            <p className={styles.a}>{f.a}</p>
          </details>
        ))}
      </section>

      <aside className={`${ui.card} ${styles.contact}`} aria-labelledby="contact-title">
        <h2 id="contact-title" className={ui.cardTitle}>
          {t.contactTitle}
        </h2>
        <p className={styles.contactText}>{t.contactText}</p>
        <ul className={styles.channels}>
          <li>
            <span className={styles.channelIcon} aria-hidden>
              <Mail size={18} />
            </span>
            <span>
              <small>{t.emailLabel}</small>
              <a href="mailto:info@agence.blackpearls.sa" dir="ltr" aria-label={t.emailAria}>
                <strong>info@agence.blackpearls.sa</strong>
              </a>
            </span>
          </li>
          <li>
            <span className={styles.channelIcon} aria-hidden>
              <Phone size={18} />
            </span>
            <span>
              <small>{t.phoneLabel}</small>
              <a href="https://wa.me/966507042183" target="_blank" rel="noreferrer" dir="ltr" aria-label={t.phoneAria}>
                <strong>+966 50 704 2183</strong>
              </a>
            </span>
          </li>
        </ul>
        {/* Opens the contact form on the home page */}
        <Link href={locale === "en" ? "/en#contact" : "/#contact"} className={`${ui.btn} ${ui.btnPrimary} ${ui.btnBlock}`}>
          {t.ask}
        </Link>
      </aside>
    </div>
  );
}
