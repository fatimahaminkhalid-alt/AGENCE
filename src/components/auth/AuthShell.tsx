import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { routes } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";
import styles from "./AuthShell.module.css";
import { getContent, type Locale } from "@/lib/i18n";

/**
 * The shared frame for every account page:
 * - top bar: logo + "العودة إلى الرئيسية"
 * - centered page content (the form or account type choices)
 */

type Props = {
  children: ReactNode;
  wide?: boolean;
  locale?: Locale;
};

export function AuthShell({ children, wide = false, locale = "ar" }: Props) {
  const { routes, header } = getContent(locale);
  const isEnglish = locale === "en";

  return (
    <div className={styles.shell}>
      <div className={styles.main}>
        <header className={styles.top}>
          <Link href={routes.home} className={styles.logo} aria-label={header.homeLabel}>
            <Image
              src={locale === "en" ? "/AGENCE/images/logo%20en%20.jpeg" : "/AGENCE/images/logo.webp"}
              alt={header.brand}
              width={46}
              height={locale === "en" ? 46 : 69}
              priority
            />
          </Link>
          <Link href={routes.home} className={styles.back}>
            <Icon name={locale === "en" ? "arrowLeft" : "arrowRight"} />
            {isEnglish ? "Back to home" : "العودة إلى الرئيسية"}
          </Link>
        </header>

        <main className={`${styles.content} ${wide ? styles.wide : ""}`}>{children}</main>
      </div>
    </div>
  );
}
