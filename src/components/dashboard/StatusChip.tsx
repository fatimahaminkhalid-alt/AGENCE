import type { RequestStatus } from "@/lib/requests";
import type { Locale } from "@/lib/i18n";
import { getDashText } from "@/lib/dashboard-i18n";
import styles from "./StatusChip.module.css";

/* The status names are in dashboard-i18n.ts (status) */
export default function StatusChip({ status, locale = "ar" }: { status: RequestStatus; locale?: Locale }) {
  return (
    <span className={`${styles.chip} ${styles[status]}`}>
      <span className={styles.dot} aria-hidden />
      {getDashText(locale).status[status]}
    </span>
  );
}