import Link from "next/link";
import { CalendarDays, Inbox, RefreshCw } from "lucide-react";
import type { ReactNode } from "react";
import type { ServiceRequest } from "@/lib/requests";
import StatusChip from "./StatusChip";
import type { Locale } from "@/lib/i18n";
import { dashPath, getDashText } from "@/lib/dashboard-i18n";
import styles from "./RequestCard.module.css";

function Meta({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className={styles.meta}>
      <span className={styles.metaIcon} aria-hidden>{icon}</span>
      <div>
        <p className={styles.metaLabel}>{label}</p>
        <p className={styles.metaValue}>{value}</p>
      </div>
    </div>
  );
}

export default function RequestCard({ request, locale = "ar" }: { request: ServiceRequest; locale?: Locale }) {
  const t = getDashText(locale).requestCard;
  const offers = request.offersCount > 0 ? t.offersCount(request.offersCount) : t.noOffers;

  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <h3 className={styles.title}>{request.title}</h3>
        <div className={styles.sub}>
          <span className={styles.category}>{request.category}</span>
          <StatusChip status={request.status} locale={locale} />
        </div>
      </div>

      <div className={styles.metas}>
        <Meta icon={<CalendarDays size={18} />} label={t.published} value={request.publishedAt ?? t.notPublished} />
        <Meta icon={<Inbox size={18} />} label={t.offers} value={offers} />
        <Meta icon={<RefreshCw size={18} />} label={t.updated} value={request.updatedAt} />
      </div>

      <Link href={dashPath(locale, `/dashboard/client/requests/${request.id}`)} className={styles.button}>
        {t.details}
      </Link>
    </article>
  );
}