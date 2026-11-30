/**
 * The beneficiary dashboard pages, written once for both languages.
 * Each file in app/dashboard/client/... (Arabic) and app/en/dashboard/client/... (English)
 * shows one of these views with locale="ar" or locale="en".
 * To change a page's layout, change it here and it changes in both languages.
 */

import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Lightbulb } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { dashPath, getDashText } from "@/lib/dashboard-i18n";
import { getClientData, getRequest } from "@/lib/client-data";
import Topbar from "./Topbar";
import PageHeader from "./PageHeader";
import RequestsOverview from "./RequestsOverview";
import StatusChip from "./StatusChip";
import OfferCard from "./OfferCard";
import NewRequestForm from "./NewRequestForm";
import OffersList from "./OffersList";
import SavedProviders from "./SavedProviders";
import Messenger from "./Messenger";
import NotificationsList from "./NotificationsList";
import SettingsForms from "./SettingsForms";
import SupportCenter from "./SupportCenter";
import ui from "./ui.module.css";
import layout from "@/app/dashboard/client/layout.module.css";
import homeStyles from "@/app/dashboard/client/home.module.css";
import detailsStyles from "@/app/dashboard/client/requests/[id]/details.module.css";
import newStyles from "@/app/dashboard/client/requests/new/new.module.css";

type Props = { locale: Locale };

/* ---------- Dashboard home ---------- */
export function ClientHomeView({ locale }: Props) {
  const t = getDashText(locale);
  const { requests } = getClientData(locale);
  return (
    <main className={layout.main}>
      <Topbar title={t.home.title} locale={locale} />

      <section className={`${ui.card} ${homeStyles.welcome}`}>
        <div className={homeStyles.welcomeText}>
          <h1 className={homeStyles.welcomeTitle}>{t.home.welcome(t.user.client)}</h1>
          <p className={homeStyles.welcomeSub}>{t.home.sub}</p>
          <Link href={dashPath(locale, "/dashboard/client/requests/new")} className={`${ui.btn} ${ui.btnPrimary} ${ui.btnLg}`}>
            {t.home.newRequest}
          </Link>
        </div>
      </section>

      {/* "My requests" list, or the empty state. Suspense is needed because the component reads ?empty=1 from the URL */}
      <Suspense fallback={null}>
        <RequestsOverview requests={requests} locale={locale} />
      </Suspense>
    </main>
  );
}

/* ---------- Request details ---------- */
export function ClientRequestView({ id, locale }: Props & { id: string }) {
  const request = getRequest(id, locale);
  if (!request) notFound();

  const t = getDashText(locale).details;
  const requestOffers = getClientData(locale).offers.filter((o) => o.requestId === request.id);
  const stats = [
    { label: t.budget, value: request.budget },
    { label: t.duration, value: request.duration },
    { label: t.publishedAt, value: request.publishedAt ?? t.notPublished },
    { label: t.deadline, value: request.deadline ?? t.notSet },
  ];

  return (
    <main className={layout.main}>
      <Topbar title={t.title} locale={locale} />

      <PageHeader
        title={request.title}
        subtitle={
          <span className={detailsStyles.sub}>
            {request.category}
            <StatusChip status={request.status} locale={locale} />
          </span>
        }
        action={
          // A request-edit screen isn't in the design yet, so it opens the request form
          <Link href={dashPath(locale, "/dashboard/client/requests/new")} className={`${ui.btn} ${ui.btnOutline}`}>
            {t.edit}
          </Link>
        }
      />

      <section className={`${ui.card} ${ui.cardPad} ${detailsStyles.about}`} aria-labelledby="about-request">
        <h2 id="about-request" className={ui.cardTitle}>
          {t.about}
        </h2>
        <p className={detailsStyles.description}>{request.description}</p>
        <dl className={detailsStyles.stats}>
          {stats.map((s) => (
            <div key={s.label} className={detailsStyles.stat}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={detailsStyles.offers} aria-labelledby="request-offers">
        <div className={ui.sectionHeader}>
          <h2 id="request-offers" className={ui.sectionTitle}>
            {t.received}
          </h2>
          <span className={ui.count}>{t.offersCount(requestOffers.length)}</span>
        </div>

        {requestOffers.length > 0 ? (
          requestOffers.map((o) => <OfferCard key={o.id} offer={o} locale={locale} />)
        ) : (
          <p className={`${ui.card} ${detailsStyles.noOffers}`}>
            {request.status === "draft" ? t.draftNote : t.noOffersNote}
          </p>
        )}
      </section>
    </main>
  );
}

/* ---------- Create a new request ---------- */
export function ClientNewRequestView({ locale }: Props) {
  const t = getDashText(locale).newRequest;
  return (
    <main className={layout.main}>
      <Topbar title={t.title} locale={locale} />
      <PageHeader title={t.title} subtitle={t.subtitle} />

      <div className={newStyles.grid}>
        <NewRequestForm locale={locale} />

        <aside className={newStyles.tips} aria-labelledby="tips-title">
          <h2 id="tips-title" className={newStyles.tipsTitle}>
            <Lightbulb size={20} aria-hidden />
            {t.tipsTitle}
          </h2>
          <ul className={newStyles.tipsList}>
            {t.tips.map((tip) => (
              <li key={tip}>
                <Check size={18} aria-hidden />
                {tip}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  );
}

/* ---------- Received offers ---------- */
export function ClientOffersView({ locale }: Props) {
  const t = getDashText(locale).offers;
  return (
    <main className={layout.main}>
      <Topbar title={t.title} locale={locale} />
      <PageHeader title={t.title} subtitle={t.subtitle} />
      <OffersList offers={getClientData(locale).offers} locale={locale} />
    </main>
  );
}

/* ---------- Saved providers ---------- */
export function ClientSavedView({ locale }: Props) {
  const t = getDashText(locale).saved;
  return (
    <main className={layout.main}>
      <Topbar title={t.title} locale={locale} />
      <PageHeader title={t.title} subtitle={t.subtitle} />
      <SavedProviders providers={getClientData(locale).savedProviders} locale={locale} />
    </main>
  );
}

/* ---------- Messages ---------- */
export function ClientMessagesView({ locale }: Props) {
  const t = getDashText(locale).messages;
  return (
    <main className={layout.main}>
      <Topbar title={t.title} locale={locale} />
      <PageHeader title={t.title} subtitle={t.subtitle} />
      <Messenger conversations={getClientData(locale).conversations} locale={locale} />
    </main>
  );
}

/* ---------- Notifications ---------- */
export function ClientNotificationsView({ locale }: Props) {
  const t = getDashText(locale).notifications;
  return (
    <main className={layout.main}>
      <Topbar title={t.title} locale={locale} />
      {/* The page header is inside the list because the "mark all as read" button changes the list's state */}
      <NotificationsList notifications={getClientData(locale).notifications} locale={locale} />
    </main>
  );
}

/* ---------- Account settings ---------- */
export function ClientSettingsView({ locale }: Props) {
  const t = getDashText(locale).settings;
  const { account, prefs } = getClientData(locale);
  return (
    <main className={layout.main}>
      <Topbar title={t.title} locale={locale} />
      <PageHeader title={t.title} subtitle={t.subtitle} />
      <SettingsForms account={account} prefs={prefs} locale={locale} />
    </main>
  );
}

/* ---------- Support ---------- */
export function ClientSupportView({ locale }: Props) {
  const t = getDashText(locale).support;
  return (
    <main className={layout.main}>
      <Topbar title={t.title} locale={locale} />
      <PageHeader title={t.title} subtitle={t.subtitle} />
      <SupportCenter faqs={getClientData(locale).faqs} locale={locale} />
    </main>
  );
}
