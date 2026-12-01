import Link from "next/link";
import { Clock, Flag, Wallet } from "lucide-react";
import type { ReactNode } from "react";
import type { Opportunity } from "@/lib/opportunities";
import ui from "./ui.module.css";
import type { Locale } from "@/lib/i18n";
import { dashPath } from "@/lib/dashboard-i18n";
import { getProviderText } from "@/lib/provider-i18n";
import styles from "./OpportunityCard.module.css";

function Meta({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className={styles.meta}>
      <span className={styles.metaIcon} aria-hidden>
        {icon}
      </span>
      <div>
        <p className={styles.metaLabel}>{label}</p>
        <p className={styles.metaValue}>{value}</p>
      </div>
    </div>
  );
}

/** Opportunity card (dashboard home and the opportunities page) */
export default function OpportunityCard({ opportunity, locale = "ar" }: { opportunity: Opportunity; locale?: Locale }) {
  const t = getProviderText(locale).card;
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={ui.tag}>{opportunity.category}</span>
        <span className={styles.posted}>{opportunity.postedAt}</span>
      </div>

      <h3 className={styles.title}>{opportunity.title}</h3>
      <p className={styles.desc}>{opportunity.description}</p>

      <div className={styles.metas}>
        <Meta icon={<Wallet size={18} />} label={t.budget} value={opportunity.budget} />
        <Meta icon={<Clock size={18} />} label={t.duration} value={opportunity.duration} />
        <Meta icon={<Flag size={18} />} label={t.deadline} value={opportunity.deadline} />
      </div>

      <div className={styles.footer}>
        <Link
          href={dashPath(locale, `/dashboard/provider/opportunities/${opportunity.id}`)}
          className={`${ui.btn} ${ui.btnOutline}`}
          aria-label={t.detailsOf(opportunity.title)}
        >
          {t.details}
        </Link>
      </div>
    </article>
  );
}
