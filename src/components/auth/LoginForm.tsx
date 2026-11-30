"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { postJson } from "@/lib/api";
import { validateLogin, type Errors, type LoginData } from "@/lib/auth-validation";
import { Field } from "@/components/forms/Field";
import { FormAlert } from "@/components/forms/FormAlert";
import { SocialButtons } from "./SocialButtons";
import styles from "./auth.module.css";
import { getContent, type Locale } from "@/lib/i18n";

/**
 * Login form. Its states as in the design:
 * - empty fields   → a message under each field
 * - wrong details  → "بيانات الدخول غير صحيحة..."
 * - server/network failure → "تعذّر تسجيل الدخول..."
 */

type Status = "idle" | "sending" | "invalid" | "failed";

export function LoginForm({ locale = "ar" }: { locale?: Locale }) {
  const isEnglish = locale === "en";
  const { routes } = getContent(locale);
  const router = useRouter();
  const [registered, setRegistered] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<LoginData>({ identifier: "", password: "" });
  const [errors, setErrors] = useState<Errors<LoginData>>({});
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    setRegistered(new URLSearchParams(window.location.search).get("registered") === "1");
  }, []);

  function update(name: keyof LoginData, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    // If the field had an error, re-check it as soon as the user fixes it
    if (errors[name]) setErrors((e) => ({ ...e, [name]: validateLogin(next, locale)[name] }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("idle");

    const found = validateLogin(values, locale);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const res = await postJson<{ errors?: Errors<LoginData> }>("/api/auth/login", values);

    if (res.ok) {
      router.push(routes.dashboardClient);
      return;
    }
    if (res.status === 422 && res.data.errors) {
      setErrors(res.data.errors);
      setStatus("idle");
      return;
    }
    setStatus(res.status === 401 ? "invalid" : "failed");
  }

  return (
    <>
      <h1 className={styles.heading}>{isEnglish ? "Welcome back" : "مرحبًا بعودتك"}</h1>
      <p className={styles.sub}>{isEnglish ? "Sign in to your AGENCE account." : "سجّل الدخول إلى حسابك في ايجنس."}</p>

      <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
        {registered && status === "idle" && (
          <FormAlert type="success">{isEnglish ? "Your account has been created. Sign in to continue." : "تم إنشاء حسابك بنجاح. سجّل الدخول للمتابعة."}</FormAlert>
        )}

        <SocialButtons locale={locale} />

        {status === "invalid" && <FormAlert type="error">{isEnglish ? "The sign-in details are incorrect. Check them and try again." : "بيانات الدخول غير صحيحة. تحقق منها وحاول مرة أخرى."}</FormAlert>}
        {status === "failed" && <FormAlert type="error">{isEnglish ? "Unable to sign in. Please try again." : "تعذّر تسجيل الدخول. حاول مرة أخرى."}</FormAlert>}

        <Field
          label={isEnglish ? "Email address or mobile number" : "البريد الإلكتروني أو رقم الجوال"}
          name="identifier"
          type="text"
          autoComplete="username"
          placeholder={isEnglish ? "Enter your email or mobile number" : "أدخل بريدك الإلكتروني أو رقم جوالك"}
          value={values.identifier}
          onChange={(e) => update("identifier", e.target.value)}
          error={errors.identifier}
        />

        <Field
          label={isEnglish ? "Password" : "كلمة المرور"}
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder={isEnglish ? "Enter your password" : "أدخل كلمة المرور"}
          value={values.password}
          onChange={(e) => update("password", e.target.value)}
          error={errors.password}
        />

        <Link href={routes.forgotPassword} className={styles.forgot}>
          {isEnglish ? "Forgot password?" : "نسيت كلمة المرور؟"}
        </Link>

        <button
          type="submit"
          className={`btn btn--primary btn--pill ${styles.submit}`}
          disabled={status === "sending"}
          aria-busy={status === "sending"}
        >
          {status === "sending" ? (isEnglish ? "Signing in…" : "جارٍ تسجيل الدخول…") : isEnglish ? "Sign in" : "تسجيل الدخول"}
        </button>

        <p className={styles.switch}>
          {isEnglish ? "Don't have an account?" : "ليس لديك حساب؟"} <Link href={routes.register}>{isEnglish ? "Create an account" : "أنشئ حسابًا جديدًا"}</Link>
        </p>
      </form>
    </>
  );
}
