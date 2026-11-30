"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { postJson } from "@/lib/api";
import { validateForgot } from "@/lib/auth-validation";
import { Field } from "@/components/forms/Field";
import { FormAlert } from "@/components/forms/FormAlert";
import { Icon } from "@/components/ui/Icon";
import styles from "./auth.module.css";
import { getContent, type Locale } from "@/lib/i18n";

/**
 * Password recovery. Its states as in the design:
 * - account not found → red alert + red field border
 * - success          → green alert
 */

type Status = "idle" | "sending" | "sent" | "notFound" | "failed";

export function ForgotPasswordForm({ locale = "ar" }: { locale?: Locale }) {
  const isEnglish = locale === "en";
  const { routes } = getContent(locale);
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState<string>();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validateForgot({ identifier }, locale);
    setError(found.identifier);
    if (found.identifier) {
      setStatus("idle");
      return;
    }

    setStatus("sending");
    const res = await postJson("/api/auth/forgot-password", { identifier });
    setStatus(res.ok ? "sent" : res.status === 404 ? "notFound" : "failed");
  }

  return (
    <>
      <h1 className={styles.heading}>{isEnglish ? "Reset your password" : "استعادة كلمة المرور"}</h1>
      <p className={styles.sub}>{isEnglish ? "Enter your email address or mobile number, and we'll send you instructions to reset your password." : "أدخل بريدك الإلكتروني أو رقم جوالك، وسنرسل إليك تعليمات استعادة كلمة المرور."}</p>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {status === "notFound" && (
          <FormAlert type="error">{isEnglish ? "We couldn't find an account with those details. Check them and try again." : "لم نتمكن من العثور على حساب بهذه البيانات. تحقق منها وحاول مرة أخرى."}</FormAlert>
        )}
        {status === "failed" && <FormAlert type="error">{isEnglish ? "Unable to send instructions. Please try again." : "تعذّر إرسال التعليمات. حاول مرة أخرى."}</FormAlert>}
        {status === "sent" && <FormAlert type="success">{isEnglish ? "Password reset instructions have been sent." : "تم إرسال تعليمات استعادة كلمة المرور."}</FormAlert>}

        <Field
          label={isEnglish ? "Email address or mobile number" : "البريد الإلكتروني أو رقم الجوال"}
          name="identifier"
          type="text"
          autoComplete="username"
          placeholder={isEnglish ? "Enter your email or mobile number" : "أدخل بريدك الإلكتروني أو رقم جوالك"}
          value={identifier}
          onChange={(e) => {
            setIdentifier(e.target.value);
            if (error) setError(validateForgot({ identifier: e.target.value }, locale).identifier);
            if (status === "notFound") setStatus("idle");
          }}
          error={error}
          invalid={status === "notFound"}
        />

        <button
          type="submit"
          className={`btn btn--primary btn--pill ${styles.submit}`}
          disabled={status === "sending"}
          aria-busy={status === "sending"}
        >
          {status === "sending" ? (isEnglish ? "Sending…" : "جارٍ الإرسال…") : isEnglish ? "Send instructions" : "إرسال التعليمات"}
        </button>

        <Link href={routes.login} className={styles.backLink}>
          <Icon name={isEnglish ? "arrowLeft" : "arrowRight"} />
          {isEnglish ? "Back to sign in" : "العودة إلى تسجيل الدخول"}
        </Link>
      </form>
    </>
  );
}
