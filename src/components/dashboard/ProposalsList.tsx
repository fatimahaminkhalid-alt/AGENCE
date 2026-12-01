"use client";

/**
 * "عروضي" page: 4 stat cards + status filters + the proposals list.
 * Each row: the opportunity name, the beneficiary and the date, the status, the offer value, and "عرض التفاصيل".
 */

import { useState } from "react";
import Link from "next/link";
import type { Proposal, ProposalStatus } from "@/lib/provider-dashboard";
import type { Locale } from "@/lib/i18n";
import { dashPath } from "@/lib/dashboard-i18n";
import { getProviderText } from "@/lib/provider-i18n";
import ui from "./ui.module.css";
import styles from "./ProposalsList.module.css";

/* The filter names come from provider-i18n.ts (proposals) */
const filterKeys = ["all", "review", "accepted", "rejected"] as const;

const pillTone: Record<ProposalStatus, string> = {
  accepted: ui.pillGreen,
  review: ui.pillBlue,
  rejected: ui.pillGrey,
};

type Props = {
  proposals: Proposal[];
  stats: { total: number; review: number; accepted: number; rejected: number };
  locale?: Locale;
};

export default function ProposalsList({ proposals, stats, locale = "ar" }: Props) {
  const t = getProviderText(locale).proposals;
  const [filter, setFilter] = useState<(typeof filterKeys)[number]>("all");
  const list = filter === "all" ? proposals : proposals.filter((p) => p.status === filter);

  const statCards = [
    { label: t.total, value: stats.total },
    { label: t.review, value: stats.review },
    { label: t.accepted, value: stats.accepted },
    { label: t.rejected, value: stats.rejected },
  ];

  return (
    <div className={styles.wrap}>
      <dl className={styles.stats}>
        {statCards.map((s) => (
          <div key={s.label} className={`${ui.card} ${styles.stat}`}>
            <dt className={styles.statLabel}>{s.label}</dt>
            <dd className={styles.statValue}>{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className={ui.chips} role="group" aria-label={t.filterLabel}>
        {filterKeys.map((key) => (
          <button key={key} type="button" className={ui.chip} aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {t[key]}
          </button>
        ))}
      </div>

      {list.length > 0 ? (
        <ul className={styles.list}>
          {list.map((p) => (
            <li key={p.id} className={`${ui.card} ${styles.row}`}>
              <div className={styles.main}>
                <h2 className={styles.title}>{p.title}</h2>
                <p className={styles.meta}>
                  {t.meta(p.client, p.submittedAt)}
                </p>
              </div>
              <span className={`${ui.pill} ${pillTone[p.status]} ${styles.status}`}>{t.status[p.status]}</span>
              <div className={styles.price}>
                <span className={styles.priceValue}>{p.price}</span>
                <span className={styles.priceLabel}>{t.value}</span>
              </div>
              <Link
                href={dashPath(locale, `/dashboard/provider/opportunities/${p.opportunityId}`)}
                className={`${ui.btn} ${ui.btnOutline} ${styles.action}`}
                aria-label={getProviderText(locale).card.detailsOf(p.title)}
              >
                {getProviderText(locale).card.details}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className={`${ui.card} ${ui.emptyNote}`}>{t.empty}</div>
      )}
    </div>
  );
}
