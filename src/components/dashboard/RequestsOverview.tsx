"use client";

/**
 * "طلباتي" section on the dashboard home: the request list, or the "ابدأ بطلبك الأول" state if there are none.
 *
 * Preview: add ?empty=1 to the URL to see the empty state even when sample data exists
 * (e.g. /dashboard/client?empty=1). This is for development only and has no effect for real users.
 */

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ServiceRequest } from "@/lib/requests";
import RequestCard from "./RequestCard";
import ui from "./ui.module.css";
import type { Locale } from "@/lib/i18n";
import { dashPath, getDashText } from "@/lib/dashboard-i18n";
import styles from "./RequestsOverview.module.css";

export default function RequestsOverview({ requests, locale = "ar" }: { requests: ServiceRequest[]; locale?: Locale }) {
  const t = getDashText(locale).home;
  const forceEmpty = useSearchParams().get("empty") === "1";
  const list = forceEmpty ? [] : requests;

  if (list.length === 0) {
    return (
      <section className={`${ui.card} ${styles.empty}`}>
        <h2 className={styles.emptyTitle}>{t.emptyTitle}</h2>
        <p className={styles.emptyText}>{t.emptyText}</p>
        <Link href={dashPath(locale, "/dashboard/client/requests/new")} className={`${ui.btn} ${ui.btnPrimary}`}>
          {t.emptyCta}
        </Link>
      </section>
    );
  }

  return (
    <section aria-labelledby="my-requests" className={styles.section}>
      <div className={ui.sectionHeader}>
        <h2 id="my-requests" className={ui.sectionTitle}>
          {t.myRequests}
        </h2>
        <span className={ui.count}>{t.requestsCount(list.length)}</span>
      </div>
      <div className={styles.list}>
        {list.map((r) => (
          <RequestCard key={r.id} request={r} locale={locale} />
        ))}
      </div>
    </section>
  );
}
