"use client";

/**
 * "Register your interest" in the hero. Hidden when the page opens: it appears (same place, same design)
 * after a click on any "register your interest" button, or when the address ends with #interest….
 * the role (client, agency, freelancer) and the email only, no password.
 * - The "register as a client" buttons on the page choose "client" by themselves; the "provider" buttons leave
 *   agency or freelancer to the visitor. Either way the visitor can change the role.
 * - After a click on any of those buttons, the keyboard focus moves to the first field still to fill.
 * - Each result has its own message: missing field, saved, already registered, failed (what was typed stays).
 */

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getContent, type Locale } from "@/lib/i18n";
import { ROLES, sendInterest, validateInterest, visitSource, type InterestData, type InterestErrors, type Role, type SendResult } from "@/lib/interest";
import styles from "./InterestForm.module.css";

export function InterestForm({ locale = "ar" }: { locale?: Locale }) {
  const { interestForm: t, routes } = getContent(locale);
  const [data, setData] = useState<InterestData>({ role: "", email: "" });
  const [errors, setErrors] = useState<InterestErrors>({});
  const [result, setResult] = useState<SendResult | null>(null);
  const [sending, setSending] = useState(false);
  const [open, setOpen] = useState(false); // the form shows only after a "register your interest" click
  const formRef = useRef<HTMLFormElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);

  // Arriving from a "register your interest" link (#interest, #interest-client, #interest-provider)
  useEffect(() => {
    const apply = (hash: string) => {
      if (!hash.startsWith("#interest")) return;
      setOpen(true);
      const client = hash === "#interest-client";
      if (client) setData((d) => ({ ...d, role: "client" }));
      // Wait for the page to scroll, then put the focus on the first field to fill
      window.setTimeout(() => {
        const form = formRef.current;
        if (!form) return;
        if (client) emailRef.current?.focus({ preventScroll: true });
        else {
          const first = form.querySelector<HTMLInputElement>(
            hash === "#interest-provider" ? 'input[value="agency"]' : 'input[name="role"]'
          );
          first?.focus({ preventScroll: true });
        }
      }, 450);
    };
    // The form opens only on a click (never by itself when the page loads or is reloaded)
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#interest"]');
      if (!link) return;
      apply(link.getAttribute("href") ?? "");
      // Remove #interest… from the address after the page scrolls, so a reload starts with the form hidden again
      window.setTimeout(() => history.replaceState(null, "", window.location.pathname + window.location.search), 0);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const setRole = (role: Role) => {
    setData((d) => ({ ...d, role }));
    setErrors((e) => ({ ...e, role: undefined }));
    setResult(null);
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return; // a second click while sending does nothing
    const found = validateInterest(data, t.errors);
    setErrors(found);
    setResult(null);
    if (found.role) {
      formRef.current?.querySelector<HTMLInputElement>('input[name="role"]')?.focus();
      return;
    }
    if (found.email) {
      emailRef.current?.focus();
      return;
    }
    setSending(true);
    const res = await sendInterest({
      role: data.role as Role,
      email: data.email,
      locale,
      source: visitSource(),
    });
    setSending(false);
    setResult(res);
    // The button was disabled while sending, so the focus went back to the page: return it to the button
    if (res === "error" || res === "not-ready") window.requestAnimationFrame(() => submitRef.current?.focus());
  }

  // Not opened yet: nothing shows, and the video stays visible beside the text
  if (!open) return null;

  // Saved (or already on the list): the form is replaced by the confirmation, and the focus moves to it
  if (result === "ok" || result === "duplicate") {
    return (
      <div className={styles.card} role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <p className={styles.doneTitle}>{result === "ok" ? t.success : t.duplicate}</p>
        <p className={styles.doneText}>{t.successNote}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} className={styles.card} onSubmit={onSubmit} noValidate aria-labelledby="interest-title">
      <h2 id="interest-title" className={styles.title}>
        {t.title}
      </h2>

      <fieldset className={styles.roles} aria-describedby={errors.role ? "interest-role-error" : undefined}>
        <legend className={styles.label}>{t.roleLabel}</legend>
        <div className={styles.roleRow}>
          {ROLES.map((role) => (
            <label key={role} className={`${styles.role} ${data.role === role ? styles.roleOn : ""}`}>
              <input
                type="radio"
                name="role"
                value={role}
                checked={data.role === role}
                onChange={() => setRole(role)}
                aria-invalid={errors.role ? true : undefined}
              />
              {t.roles[role]}
            </label>
          ))}
        </div>
        {errors.role && (
          <p id="interest-role-error" className={styles.error}>
            {errors.role}
          </p>
        )}
      </fieldset>

      <div className={styles.field}>
        <label htmlFor="interest-email" className={styles.label}>
          {t.emailLabel}
        </label>
        <input
          ref={emailRef}
          id="interest-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          placeholder="name@example.com"
          value={data.email}
          onChange={(e) => {
            setData((d) => ({ ...d, email: e.target.value }));
            if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
          }}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "interest-email-error interest-email-help" : "interest-email-help"}
        />
        {errors.email && (
          <p id="interest-email-error" className={styles.error}>
            {errors.email}
          </p>
        )}
        <p id="interest-email-help" className={styles.help}>
          {t.emailHelp}{" "}
          <a href={`/AGENCE${routes.privacy}`}>{t.privacy}</a>
        </p>
      </div>

      {/* Failed or not connected yet: what was typed stays, and the message says what to do */}
      {result === "error" && (
        <p className={styles.failure} role="alert">
          {t.failure}
        </p>
      )}
      {result === "not-ready" && (
        <p className={styles.notice} role="status">
          {t.notReady}
        </p>
      )}

      <button ref={submitRef} type="submit" className={styles.submit} disabled={sending} aria-busy={sending}>
        {sending ? t.sending : t.submit}
      </button>
    </form>
  );
}