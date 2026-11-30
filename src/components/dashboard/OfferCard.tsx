"use client";

/**
 * Offer card from a service provider (used on the "تفاصيل الطلب" and "العروض المستلمة" pages).
 * - "اختيار مقدم الخدمة": selects this offer (demo: changes the button's state only, until there's a database)
 * - "عرض العرض": opens the full offer details under the card
 */

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import type { Offer } from "@/lib/client-dashboard";
import ui from "./ui.module.css";
import type { Locale } from "@/lib/i18n";
import { dashPath, getDashText } from "@/lib/dashboard-i18n";
import styles from "./OfferCard.module.css";

type Props = {
  offer: Offer;
  showRequest?: boolean; // shows the "على طلب: ..." line on the offers page
  locale?: Locale;
};

export default function OfferCard({ offer, showRequest = false, locale = "ar" }: Props) {
  const t = getDashText(locale).offers;
  const [chosen, setChosen] = useState(false);
  const [open, setOpen] = useState(false);
  const detailsId = `offer-details-${offer.id}`;

  return (
    <article className={`${ui.card} ${styles.card}`}>
      <div className={styles.top}>
        <div className={styles.who}>
          <span className={ui.avatar} aria-hidden>
            {offer.initial}
          </span>
          <div>
            <h3 className={styles.name}>{offer.provider}</h3>
            <p className={styles.kind}>
              {offer.kind} · {offer.specialty}
            </p>
          </div>
        </div>
        <div className={styles.price}>
          <p className={styles.amount}>{offer.price}</p>
          <p className={styles.duration}>{t.durationLine(offer.duration)}</p>
        </div>
      </div>

      {showRequest && <p className={styles.request}>{t.onRequest(offer.requestTitle)}</p>}
      <p className={styles.summary}>{offer.summary}</p>

      {open && (
        <dl id={detailsId} className={styles.details}>
          <div>
            <dt>{t.value}</dt>
            <dd>{offer.price}</dd>
          </div>
          <div>
            <dt>{t.duration}</dt>
            <dd>{offer.duration}</dd>
          </div>
          <div>
            <dt>{t.kind}</dt>
            <dd>{offer.kind}</dd>
          </div>
          <div>
            <dt>{t.specialty}</dt>
            <dd>{offer.specialty}</dd>
          </div>
          <Link href={dashPath(locale, "/dashboard/client/messages")} className={styles.message}>
            {t.message(offer.provider)}
          </Link>
        </dl>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={`${ui.btn} ${chosen ? styles.chosen : ui.btnPrimary}`}
          onClick={() => setChosen((v) => !v)}
          aria-pressed={chosen}
        >
          {chosen && <Check size={18} aria-hidden />}
          {chosen ? t.chosen : t.choose}
        </button>
        <button
          type="button"
          className={`${ui.btn} ${ui.btnOutline}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={detailsId}
        >
          {open ? t.hide : t.show}
        </button>
      </div>
    </article>
  );
}
