/**
 * The service provider dashboard sample data in the page's language.
 * Arabic: opportunities.ts + provider-dashboard.ts. English: opportunities.en.ts + provider-dashboard.en.ts.
 * Later, when there's a database, these functions fetch the data from it instead.
 */
import type { Locale } from "./i18n";
import * as arOpp from "./opportunities";
import * as enOpp from "./opportunities.en";
import * as ar from "./provider-dashboard";
import * as en from "./provider-dashboard.en";

export function getProviderData(locale: Locale = "ar") {
  const opp = locale === "en" ? enOpp : arOpp;
  const d = locale === "en" ? en : ar;
  return {
    opportunities: opp.opportunities,
    suggestedOpportunities: opp.suggestedOpportunities,
    opportunityFilters: opp.opportunityFilters,
    provider: d.provider,
    proposals: d.proposals,
    proposalStats: d.proposalStats,
    projects: d.projects,
    services: d.services,
    works: d.works,
    workKinds: d.workKinds,
    conversations: d.providerConversations,
    notifications: d.providerNotifications,
    account: d.providerAccount,
    prefs: d.providerPrefs,
    faqs: d.providerFaqs,
  };
}

export const getOpportunity = (id: string, locale: Locale = "ar") =>
  getProviderData(locale).opportunities.find((o) => o.id === id);
