/**
 * Validation rules for the account forms (login, register, password recovery).
 * Like contact.ts: the same file runs in the browser and on the server.
 */

import { isEmail, isEmailOrPhone, isPhone, isStrongPassword } from "./validators";

export type Errors<T> = Partial<Record<keyof T, string>>;

/* ---------- Login ---------- */
export type LoginData = { identifier: string; password: string };

export function validateLogin(d: LoginData, locale: "ar" | "en" = "ar"): Errors<LoginData> {
  const e: Errors<LoginData> = {};
  if (!isEmailOrPhone(d.identifier)) e.identifier = locale === "en" ? "Enter a valid email address or mobile number." : "يرجى إدخال البريد الإلكتروني أو رقم الجوال.";
  if (!d.password) e.password = locale === "en" ? "Enter your password." : "يرجى إدخال كلمة المرور.";
  return e;
}

/* ---------- Register ---------- */
export type AccountType = "client" | "provider";
export type ProviderKind = "freelancer" | "agency";

export type RegisterData = {
  accountType: AccountType;
  providerKind?: ProviderKind;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  acceptTerms: boolean;
};

export function validateRegister(d: RegisterData, locale: "ar" | "en" = "ar"): Errors<RegisterData> {
  const e: Errors<RegisterData> = {};
  const name = d.fullName.trim();
  const isAgency = d.accountType === "provider" && d.providerKind === "agency";

  if (name.length < 2 || name.length > 100) e.fullName = locale === "en" ? (isAgency ? "Enter the agency name." : "Enter your full name.") : isAgency ? "يرجى إدخال اسم الوكالة." : "يرجى إدخال الاسم الكامل.";
  if (!isEmail(d.email)) e.email = locale === "en" ? "Enter a valid email address." : "يرجى إدخال بريد إلكتروني صحيح.";
  if (!isPhone(d.phone)) e.phone = locale === "en" ? "Enter a valid mobile number." : "يرجى إدخال رقم جوال صحيح.";
  if (!isStrongPassword(d.password)) e.password = locale === "en" ? "Password must be at least 8 characters and contain a letter and a number." : "كلمة المرور يجب أن تكون 8 أحرف على الأقل وتحتوي على حرف ورقم.";
  if (!d.acceptTerms) e.acceptTerms = locale === "en" ? "You must accept the Terms and Conditions and Privacy Policy." : "يجب الموافقة على الشروط والأحكام وسياسة الخصوصية.";
  return e;
}

/* ---------- Password recovery ---------- */
export type ForgotData = { identifier: string };

export function validateForgot(d: ForgotData, locale: "ar" | "en" = "ar"): Errors<ForgotData> {
  return isEmailOrPhone(d.identifier) ? {} : { identifier: locale === "en" ? "Enter a valid email address or mobile number." : "يرجى إدخال البريد الإلكتروني أو رقم الجوال." };
}
