import { getContent, type Locale } from "@/lib/i18n";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { SocialIcon, SOCIAL_ICONS } from "@/components/ui/SocialIcon";
import { SplitWords } from "@/components/motion/SplitWords";
import { ContactForm } from "./ContactForm";
import styles from "./Contact.module.css";

/**
 * This section is a "server component": it renders on the server and sends no JavaScript.
 * Only the form inside it (ContactForm) is a client component, because it needs interaction.
 */
export function Contact({ locale = "ar" }: { locale?: Locale }) {
  const { contactInfo, socialLinks, contactSection: t } = getContent(locale);
  return (
    <section id="contact" className="section section--tint">
      <div className={`container ${styles.grid}`}>
        <div>
          <Eyebrow star>{t.eyebrow}</Eyebrow>
          <h2 className="title-lg">
            <SplitWords text={t.title} />
          </h2>
          <p className={styles.lead} data-reveal>
            {t.lead}
          </p>

          <ul className={styles.list} data-stagger>
            {contactInfo.map((item) => (
              <li key={item.label}>
                <span className={styles.icon}>
                  <Icon name={item.icon} />
                </span>
                <div>
                  <small>{item.label}</small>
                  <strong>
                    {item.icon === "mail" ? (
                      <a href={`mailto:${item.value}`} dir="ltr">
                        {item.value}
                      </a>
                    ) : item.icon === "phone" ? (
                      <a href="https://wa.me/966507042183" target="_blank" rel="noreferrer" dir="ltr">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </strong>
                </div>
              </li>
            ))}
            <li>
              <span className={styles.icon}>
                <Icon name="share" />
              </span>
              <div>
                <small>{t.socialLabel}</small>
                {/* Each platform as its logo in a round button; the name is read by screen readers and shows on hover */}
                <ul className={styles.socials}>
                  {socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.social}
                        style={{ "--brand": SOCIAL_ICONS[social.icon].color } as CSSProperties}
                        aria-label={social.label}
                        title={social.label}
                      >
                        <SocialIcon name={social.icon} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </div>

        <div data-reveal>
          <ContactForm locale={locale} />
        </div>
      </div>
    </section>
  );
}