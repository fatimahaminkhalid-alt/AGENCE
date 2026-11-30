"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { postJson } from "@/lib/api";
import {
  validateRegister,
  type AccountType,
  type Errors,
  type ProviderKind,
  type RegisterData,
} from "@/lib/auth-validation";
import { Checkbox } from "@/components/forms/Checkbox";
import { Field } from "@/components/forms/Field";
import { FormAlert } from "@/components/forms/FormAlert";
import { SocialButtons } from "./SocialButtons";
import styles from "./auth.module.css";
import { getContent, type Locale } from "@/lib/i18n";

/**
 * One form for both account types:
 *   <RegisterForm accountType="client" />    beneficiary account
 *   <RegisterForm accountType="provider" />  service provider account (adds the freelancer/agency toggle)
 */

const arabicCopy = {
  client: {
    title: "أنشئ حساب مستفيد",
    sub: "أنشئ طلباتك، استقبل العروض، وقارن بين مقدمي الخدمات.",
  },
  provider: {
    title: "أنشئ حساب مقدم خدمة",
    sub: "اعرض خدماتك وأعمالك، واكتشف المشروعات المناسبة لتخصصك.",
  },
};

const englishCopy = {
  client: {
    title: "Create a client account",
    sub: "Create requests, receive offers, and compare service providers.",
  },
  provider: {
    title: "Create a service provider account",
    sub: "Showcase your services and work, and find projects that match your expertise.",
  },
};

export function RegisterForm({ accountType, locale = "ar" }: { accountType: AccountType; locale?: Locale }) {
  const isEnglish = locale === "en";
  const copy = isEnglish ? englishCopy : arabicCopy;
  const { routes } = getContent(locale);
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<RegisterData>({
    accountType,
    providerKind: accountType === "provider" ? "freelancer" : undefined,
    fullName: "",
    email: "",
    phone: "",
    password: "",
    acceptTerms: false,
  });
  const [errors, setErrors] = useState<Errors<RegisterData>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");

  const isAgency = values.providerKind === "agency";

  function update<K extends keyof RegisterData>(name: K, value: RegisterData[K]) {
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) setErrors((e) => ({ ...e, [name]: validateRegister(next, locale)[name] }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("idle");

    const found = validateRegister(values, locale);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const res = await postJson<{ errors?: Errors<RegisterData> }>("/api/auth/register", values);

    if (res.ok) {
      router.push(`${routes.login}?registered=1`);
      return;
    }
    if ((res.status === 422 || res.status === 409) && res.data.errors) {
      setErrors(res.data.errors);
      setStatus("idle");
      return;
    }
    setStatus("failed");
  }

  return (
    <>
      <h1 className={styles.heading}>{copy[accountType].title}</h1>
      <p className={styles.sub}>{copy[accountType].sub}</p>

      <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
        {accountType === "provider" && (
          <fieldset className={styles.segmented}>
            <legend>{isEnglish ? "Provider type" : "نوع مقدم الخدمة"}</legend>
            {(
              [
                ["freelancer", isEnglish ? "Freelancer" : "مستقل"],
                ["agency", isEnglish ? "Agency" : "وكالة"],
              ] as [ProviderKind, string][]
            ).map(([value, label]) => (
              <label key={value}>
                <input
                  type="radio"
                  name="providerKind"
                  value={value}
                  checked={values.providerKind === value}
                  onChange={() => update("providerKind", value)}
                />
                {label}
              </label>
            ))}
          </fieldset>
        )}

        <SocialButtons locale={locale} />

        {status === "failed" && <FormAlert type="error">{isEnglish ? "Unable to create your account. Please try again." : "تعذّر إنشاء الحساب. حاول مرة أخرى."}</FormAlert>}

        <Field
          label={isEnglish ? (isAgency ? "Agency name" : "Full name") : isAgency ? "اسم الوكالة" : "الاسم الكامل"}
          name="fullName"
          type="text"
          autoComplete={isAgency ? "organization" : "name"}
          placeholder={isEnglish ? (isAgency ? "Enter the agency name" : "Enter your full name") : isAgency ? "اكتب اسم الوكالة" : "اكتب اسمك الكامل"}
          value={values.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          error={errors.fullName}
        />

        <Field
          label={isEnglish ? "Email address" : "البريد الإلكتروني"}
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          placeholder={isEnglish ? "Enter your email address" : "أدخل بريدك الإلكتروني"}
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          error={errors.email}
        />

        <Field
          label={isEnglish ? "Mobile number" : "رقم الجوال"}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={isEnglish ? "Enter your mobile number" : "أدخل رقم الجوال"}
          value={values.phone}
          onChange={(e) => update("phone", e.target.value)}
          error={errors.phone}
        />

        <Field
          label={isEnglish ? "Password" : "كلمة المرور"}
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder={isEnglish ? "Create a password" : "أنشئ كلمة مرور"}
          value={values.password}
          onChange={(e) => update("password", e.target.value)}
          error={errors.password}
        />

        <Checkbox
          name="acceptTerms"
          checked={values.acceptTerms}
          onChange={(e) => update("acceptTerms", e.target.checked)}
          error={errors.acceptTerms}
        >
          {isEnglish ? "I agree to the " : "أوافق على "}<Link href={routes.terms}>{isEnglish ? "Terms and Conditions" : "الشروط والأحكام"}</Link>{isEnglish ? " and the " : " و"}<Link href={routes.privacy}>{isEnglish ? "Privacy Policy" : "سياسة الخصوصية"}</Link>
        </Checkbox>

        <button
          type="submit"
          className={`btn btn--primary btn--pill ${styles.submit}`}
          disabled={status === "sending"}
          aria-busy={status === "sending"}
        >
          {status === "sending" ? (isEnglish ? "Creating account…" : "جارٍ إنشاء الحساب…") : isEnglish ? "Create account" : "إنشاء الحساب"}
        </button>

        <p className={styles.switch}>
          {isEnglish ? "Already have an account?" : "لديك حساب بالفعل؟"} <Link href={routes.login}>{isEnglish ? "Sign in" : "تسجيل الدخول"}</Link>
        </p>
      </form>
    </>
  );
}
