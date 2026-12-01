/**
 * The service provider dashboard pages, written once for both languages.
 * Each file in app/dashboard/provider/... (Arabic) and app/en/dashboard/provider/... (English)
 * shows one of these views with locale="ar" or locale="en".
 * To change a page's layout, change it here and it changes in both languages.
 */

import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { dashPath, getDashText } from "@/lib/dashboard-i18n";
import { getProviderText } from "@/lib/provider-i18n";
import { getOpportunity, getProviderData } from "@/lib/provider-data";
import Topbar from "./Topbar";
import PageHeader from "./PageHeader";
import ProviderHomeFeed from "./ProviderHomeFeed";
import OpportunitiesBrowser from "./OpportunitiesBrowser";
import OfferForm from "./OfferForm";
import ProposalsList from "./ProposalsList";
import ProjectsList from "./ProjectsList";
import ServicesManager from "./ServicesManager";
import PortfolioGallery from "./PortfolioGallery";
import ProfileEditor from "./ProfileEditor";
import Messenger from "./Messenger";
import NotificationsList from "./NotificationsList";
import SettingsForms from "./SettingsForms";
import SupportCenter from "./SupportCenter";
import ui from "./ui.module.css";
import layout from "@/app/dashboard/provider/layout.module.css";
import homeStyles from "@/app/dashboard/provider/home.module.css";
import oppStyles from "@/app/dashboard/provider/opportunities/[id]/opportunity.module.css";

type Props = { locale: Locale };

/* ---------- Dashboard home ---------- */
export function ProviderHomeView({ locale }: Props) {
  const t = getProviderText(locale).home;
  const { provider, suggestedOpportunities } = getProviderData(locale);
  return (
    <main className={layout.main}>
      <Topbar title={t.title} role="provider" locale={locale} />

      <section className={`${ui.card} ${homeStyles.welcome}`}>
        <div className={homeStyles.welcomeText}>
          <h1 className={homeStyles.welcomeTitle}>{t.welcome(provider.firstName)}</h1>
          <p className={homeStyles.welcomeSub}>{t.sub}</p>
          <Link href={dashPath(locale, "/dashboard/provider/opportunities")} className={`${ui.btn} ${ui.btnPrimary} ${ui.btnLg}`}>
            {t.explore}
          </Link>
        </div>
      </section>

      {/* "Complete your profile" banner + suggested opportunities, or the empty state.
          Suspense is needed because the component reads ?empty=1 from the URL */}
      <Suspense fallback={null}>
        <ProviderHomeFeed opportunities={suggestedOpportunities} locale={locale} />
      </Suspense>
    </main>
  );
}

/* ---------- Available opportunities ---------- */
export function ProviderOpportunitiesView({ locale }: Props) {
  const t = getProviderText(locale).opportunities;
  return (
    <main className={layout.main}>
      <Topbar title={t.title} role="provider" locale={locale} />
      <PageHeader title={t.title} subtitle={t.subtitle} />
      <OpportunitiesBrowser opportunities={getProviderData(locale).opportunities} locale={locale} />
    </main>
  );
}

/* ---------- Opportunity details + the offer form ---------- */
export function ProviderOpportunityView({ id, locale }: Props & { id: string }) {
  const opportunity = getOpportunity(id, locale);
  if (!opportunity) notFound();

  const t = getProviderText(locale).opportunity;
  const stats = [
    { label: t.budget, value: opportunity.budget },
    { label: t.duration, value: opportunity.duration },
    { label: t.deadline, value: opportunity.deadline },
    { label: t.offers, value: t.offersCount(opportunity.offersCount) },
  ];

  return (
    <main className={layout.main}>
      <Topbar title={t.title} role="provider" locale={locale} />
      <PageHeader
        title={opportunity.title}
        subtitle={`${opportunity.category} · ${opportunity.postedAt}`}
        action={<span className={`${ui.pill} ${ui.pillBlue}`}>{t.open}</span>}
      />

      <div className={oppStyles.grid}>
        <div className={oppStyles.details}>
          <section className={`${ui.card} ${oppStyles.card}`} aria-labelledby="about-title">
            <h2 id="about-title" className={oppStyles.cardTitle}>
              {t.about}
            </h2>
            <p className={oppStyles.about}>{opportunity.about}</p>
            <dl className={oppStyles.stats}>
              {stats.map((s) => (
                <div key={s.label} className={ui.tile}>
                  <dt className={ui.tileLabel}>{s.label}</dt>
                  <dd className={ui.tileValue}>{s.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={`${ui.card} ${oppStyles.card}`} aria-labelledby="req-title">
            <h2 id="req-title" className={oppStyles.cardTitle}>
              {t.required}
            </h2>
            <ul className={oppStyles.checklist}>
              {opportunity.requirements.map((r) => (
                <li key={r}>
                  <Check size={18} aria-hidden className={oppStyles.check} />
                  {r}
                </li>
              ))}
            </ul>
          </section>

          <section className={`${ui.card} ${oppStyles.card}`} aria-labelledby="client-title">
            <h2 id="client-title" className={oppStyles.cardTitle}>
              {t.client}
            </h2>
            <div className={oppStyles.client}>
              <span className={`${ui.avatar} ${ui.avatarOrange} ${oppStyles.clientAvatar}`} aria-hidden>
                {opportunity.client.initial}
              </span>
              <div>
                <p className={oppStyles.clientName}>{opportunity.client.name}</p>
                <p className={oppStyles.clientMeta}>
                  {opportunity.client.city} · {t.memberSince(opportunity.client.memberSince)}
                </p>
              </div>
            </div>
          </section>
        </div>

        <OfferForm opportunityTitle={opportunity.title} locale={locale} />
      </div>
    </main>
  );
}

/* ---------- My proposals ---------- */
export function ProviderProposalsView({ locale }: Props) {
  const t = getProviderText(locale).proposals;
  const { proposals, proposalStats } = getProviderData(locale);
  return (
    <main className={layout.main}>
      <Topbar title={t.title} role="provider" locale={locale} />
      <PageHeader title={t.title} subtitle={t.subtitle} />
      <ProposalsList proposals={proposals} stats={proposalStats} locale={locale} />
    </main>
  );
}

/* ---------- My projects ---------- */
export function ProviderProjectsView({ locale }: Props) {
  const t = getProviderText(locale).projects;
  return (
    <main className={layout.main}>
      <Topbar title={t.title} role="provider" locale={locale} />
      <PageHeader title={t.title} subtitle={t.subtitle} />
      <ProjectsList projects={getProviderData(locale).projects} locale={locale} />
    </main>
  );
}

/* ---------- My services (the page header is inside, because "Add a service" opens its window) ---------- */
export function ProviderServicesView({ locale }: Props) {
  return (
    <main className={layout.main}>
      <Topbar title={getProviderText(locale).services.title} role="provider" locale={locale} />
      <ServicesManager services={getProviderData(locale).services} locale={locale} />
    </main>
  );
}

/* ---------- Portfolio (the page header is inside, because "Add work" opens its window) ---------- */
export function ProviderPortfolioView({ locale }: Props) {
  return (
    <main className={layout.main}>
      <Topbar title={getProviderText(locale).portfolio.title} role="provider" locale={locale} />
      <PortfolioGallery works={getProviderData(locale).works} locale={locale} />
    </main>
  );
}

/* ---------- Messages ---------- */
export function ProviderMessagesView({ locale }: Props) {
  const title = getDashText(locale).messages.title;
  const t = getProviderText(locale).messages;
  return (
    <main className={layout.main}>
      <Topbar title={title} role="provider" locale={locale} />
      <PageHeader title={title} subtitle={t.subtitle} />
      <Messenger conversations={getProviderData(locale).conversations} contextLabel={t.contextLabel} locale={locale} />
    </main>
  );
}

/* ---------- Notifications ---------- */
export function ProviderNotificationsView({ locale }: Props) {
  return (
    <main className={layout.main}>
      <Topbar title={getDashText(locale).notifications.title} role="provider" locale={locale} />
      <NotificationsList
        notifications={getProviderData(locale).notifications}
        subtitle={getProviderText(locale).notifications.subtitle}
        locale={locale}
      />
    </main>
  );
}

/* ---------- Professional profile ---------- */
export function ProviderProfileView({ locale }: Props) {
  return (
    <main className={layout.main}>
      <Topbar title={getProviderText(locale).profile.title} role="provider" locale={locale} />
      <ProfileEditor profile={getProviderData(locale).provider} locale={locale} />
    </main>
  );
}

/* ---------- Account settings ---------- */
export function ProviderSettingsView({ locale }: Props) {
  const t = getDashText(locale).settings;
  const { account, prefs } = getProviderData(locale);
  return (
    <main className={layout.main}>
      <Topbar title={t.title} role="provider" locale={locale} />
      <PageHeader title={t.title} subtitle={t.subtitle} />
      <SettingsForms account={account} prefs={prefs} locale={locale} />
    </main>
  );
}

/* ---------- Support ---------- */
export function ProviderSupportView({ locale }: Props) {
  const t = getDashText(locale).support;
  return (
    <main className={layout.main}>
      <Topbar title={t.title} role="provider" locale={locale} />
      <PageHeader title={t.title} subtitle={t.subtitle} />
      <SupportCenter faqs={getProviderData(locale).faqs} locale={locale} />
    </main>
  );
}
