"use client";

/**
 * Opportunities page: search + service type filters + the cards grid.
 * The search looks in the title, the description and the service type.
 */

import { useState } from "react";
import { Search } from "lucide-react";
import type { Opportunity } from "@/lib/opportunities";
import type { Locale } from "@/lib/i18n";
import { getProviderData } from "@/lib/provider-data";
import { getProviderText } from "@/lib/provider-i18n";
import OpportunityCard from "./OpportunityCard";
import ui from "./ui.module.css";
import styles from "./OpportunitiesBrowser.module.css";

export default function OpportunitiesBrowser({ opportunities, locale = "ar" }: { opportunities: Opportunity[]; locale?: Locale }) {
  const t = getProviderText(locale).opportunities;
  const { opportunityFilters } = getProviderData(locale);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(opportunityFilters[0].label);

  const q = query.trim();
  const has = (text: string) => text.toLowerCase().includes(q.toLowerCase()); // not case-sensitive (for English)
  const match = opportunityFilters.find((f) => f.label === filter)?.match ?? "";
  const list = opportunities.filter(
    (o) => (!match || o.category.includes(match)) && (!q || has(o.title) || has(o.description) || has(o.category)),
  );

  return (
    <div className={styles.wrap}>
      <div className={styles.controls}>
        <label className={ui.search}>
          <Search size={20} aria-hidden />
          <input
            type="search"
            placeholder={t.search}
            aria-label={t.search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <div className={ui.chips} role="group" aria-label={t.filterLabel}>
          {opportunityFilters.map((f) => (
            <button
              key={f.label}
              type="button"
              className={ui.chip}
              aria-pressed={filter === f.label}
              onClick={() => setFilter(f.label)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">
        {t.count(list.length)}
      </p>

      {list.length > 0 ? (
        <div className={styles.grid}>
          {list.map((o) => (
            <OpportunityCard key={o.id} opportunity={o} locale={locale} />
          ))}
        </div>
      ) : (
        <div className={`${ui.card} ${ui.emptyNote}`}>
          {t.noResults(q)}
        </div>
      )}
    </div>
  );
}
