/**
 * Contact-form validation rules.
 * The same file runs in the browser (instant messages for the user)
 * and on the server (real protection, since the browser can't be trusted).
 */

import { isEmail, isPhone } from "./validators";
import type { Locale } from "./i18n";

export const inquiryTypes = [
  { value: "general", label: "استفسار عام" },
  { value: "support", label: "طلب دعم" },
  { value: "partnership", label: "شراكة" },
  { value: "feedback", label: "ملاحظة أو اقتراح" },
  { value: "other", label: "غير ذلك" },
] as const;

/** The inquiry types in English (same values, translated labels) */
const inquiryLabelsEn: Record<(typeof inquiryTypes)[number]["value"], string> = {
  general: "General inquiry",
  support: "Support request",
  partnership: "Partnership",
  feedback: "Feedback or suggestion",
  other: "Other",
};

/** The inquiry types list in the page's language */
export function getInquiryTypes(locale: Locale = "ar") {
  return locale === "en" ? inquiryTypes.map((t) => ({ value: t.value, label: inquiryLabelsEn[t.value] })) : inquiryTypes;
}

export type ContactData = {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: string;
  subject: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactData, string>>;

export const emptyContact: ContactData = {
  fullName: "",
  email: "",
  phone: "",
  inquiryType: "",
  subject: "",
  message: "",
};


export const errorMessages: Record<Locale, Record<keyof ContactData, string>> = {
  ar: {
    fullName: "يرجى إدخال الاسم الكامل.",
    email: "يرجى إدخال بريد إلكتروني صحيح.",
    phone: "يرجى إدخال رقم جوال صحيح.",
    inquiryType: "يرجى اختيار نوع الاستفسار.",
    subject: "العنوان طويل جدًا.",
    message: "يرجى كتابة تفاصيل الرسالة.",
  },
  en: {
    fullName: "Please enter your full name.",
    email: "Please enter a valid email address.",
    phone: "Please enter a valid mobile number.",
    inquiryType: "Please select an inquiry type.",
    subject: "The subject is too long.",
    message: "Please write your message.",
  },
};

/** Check one field and return its error message (in the page's language), or an empty string if it's valid */
export function validateField(name: keyof ContactData, raw: string, locale: Locale = "ar"): string {
  const value = raw.trim();
  const messages = errorMessages[locale];
  switch (name) {
    case "fullName":
      return value.length >= 2 && value.length <= 100 ? "" : messages.fullName;
    case "email":
      return isEmail(value) ? "" : messages.email;
    case "phone":
      return isPhone(value) ? "" : messages.phone;
    case "inquiryType":
      return inquiryTypes.some((t) => t.value === value) ? "" : messages.inquiryType;
    case "subject": // optional
      return value.length <= 150 ? "" : messages.subject;
    case "message":
      return value.length >= 5 && value.length <= 5000 ? "" : messages.message;
  }
}

/** Check the whole form */
export function validateContact(data: ContactData, locale: Locale = "ar"): ContactErrors {
  const errors: ContactErrors = {};
  (Object.keys(emptyContact) as (keyof ContactData)[]).forEach((key) => {
    const msg = validateField(key, String(data[key] ?? ""), locale);
    if (msg) errors[key] = msg;
  });
  return errors;
}
