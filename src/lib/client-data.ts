/**
 * The beneficiary dashboard sample data in the page's language.
 * Arabic: requests.ts + client-dashboard.ts. English: requests.en.ts + client-dashboard.en.ts.
 * Later, when there's a database, these functions fetch the data from it instead.
 */
import type { Locale } from "./i18n";
import * as arRequests from "./requests";
import * as enRequests from "./requests.en";
import * as ar from "./client-dashboard";
import * as en from "./client-dashboard.en";
import type { Account, Pref } from "@/components/dashboard/SettingsForms";

const arAccount: Account = { fullName: "نورة السبيعي", email: "nora@example.com" };
const arPrefs: Pref[] = [
  { key: "offers", title: "العروض الجديدة", desc: "تنبيه عند وصول عرض جديد على طلباتك.", on: true },
  { key: "messages", title: "الرسائل", desc: "تنبيه عند وصول رسالة من مقدم خدمة.", on: true },
  { key: "newsletter", title: "النشرة البريدية", desc: "أخبار المنصة ونصائح لمشاريعك الإعلامية.", on: false },
];

export function getClientData(locale: Locale = "ar") {
  if (locale === "en") {
    return { requests: enRequests.requests, ...en };
  }
  return {
    requests: arRequests.requests,
    offers: ar.offers,
    savedProviders: ar.savedProviders,
    conversations: ar.conversations,
    notifications: ar.notifications,
    faqs: ar.faqs,
    serviceTypes: ar.serviceTypes,
    account: arAccount,
    prefs: arPrefs,
  };
}

export const getRequest = (id: string, locale: Locale = "ar") => getClientData(locale).requests.find((r) => r.id === id);
