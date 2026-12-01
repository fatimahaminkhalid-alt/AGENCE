"use client";

/**
 * "خدماتي" page: the service cards + the add/edit window.
 * "أضف خدمة" opens an empty form, and "تعديل" opens the same form filled with the service data.
 * Demo: changes disappear on reload, until it's connected to a database.
 */

import { useState, type FormEvent } from "react";
import { Briefcase, Camera, CirclePlay, PenLine, Video } from "lucide-react";
import type { Service, ServiceIcon } from "@/lib/provider-dashboard";
import type { Locale } from "@/lib/i18n";
import { getClientData } from "@/lib/client-data";
import { getProviderText } from "@/lib/provider-i18n";
import PageHeader from "./PageHeader";
import Modal from "./Modal";
import ui from "./ui.module.css";
import styles from "./ServicesManager.module.css";

const icons: Record<ServiceIcon, typeof Camera> = {
  camera: Camera,
  video: Video,
  pen: PenLine,
  motion: CirclePlay,
  other: Briefcase,
};

/** The card icon from the service type */
function iconFor(title: string): ServiceIcon {
  const t = title.toLowerCase();
  if (t.includes("التصوير") || t.includes("photo")) return "camera";
  if (t.includes("الفيديو") || t.includes("video")) return "video";
  if (t.includes("الموشن") || t.includes("motion")) return "motion";
  if (t.includes("كتابة") || t.includes("المحتوى") || t.includes("writ") || t.includes("content")) return "pen";
  return "other";
}

const blank = { title: "", description: "", startingPrice: "", duration: "", active: true };
type Draft = typeof blank;
type Errors = Partial<Record<keyof Draft, string>>;

export default function ServicesManager({ services, locale = "ar" }: { services: Service[]; locale?: Locale }) {
  const t = getProviderText(locale).services;
  const { serviceTypes } = getClientData(locale);
  const [list, setList] = useState(services);
  const [editing, setEditing] = useState<string | "new" | null>(null);
  const [draft, setDraft] = useState<Draft>(blank);
  const [errors, setErrors] = useState<Errors>({});

  // The service types not yet added, plus the type being edited, and "كتابة المحتوى" which is in the design
  const types = Array.from(new Set([...serviceTypes, ...services.map((s) => s.title), ...list.map((s) => s.title)]));

  function openNew() {
    setDraft(blank);
    setErrors({});
    setEditing("new");
  }
  function openEdit(s: Service) {
    const { title, description, startingPrice, duration, active } = s;
    setDraft({ title, description, startingPrice, duration, active });
    setErrors({});
    setEditing(s.id);
  }

  function save(e: FormEvent) {
    e.preventDefault();
    const er: Errors = {};
    if (!draft.title) er.title = t.errType;
    else if (list.some((s) => s.title === draft.title && s.id !== editing)) er.title = t.errDuplicate;
    if (draft.description.trim().length < 10) er.description = t.errDescription;
    if (!/^[\d,٠-٩٬]+$/.test(draft.startingPrice.trim())) er.startingPrice = t.errPrice;
    if (!draft.duration.trim()) er.duration = t.errDuration;
    setErrors(er);
    if (Object.keys(er).length) return;

    const data = { ...draft, startingPrice: draft.startingPrice.trim(), icon: iconFor(draft.title) };
    setList((l) =>
      editing === "new" ? [...l, { id: `s${Date.now()}`, ...data }] : l.map((s) => (s.id === editing ? { ...s, ...data } : s)),
    );
    setEditing(null);
  }

  function remove() {
    setList((l) => l.filter((s) => s.id !== editing));
    setEditing(null);
  }

  const err = (name: keyof Draft) =>
    errors[name] && (
      <p id={`svc-${name}-error`} className={ui.error}>
        {errors[name]}
      </p>
    );
  const aria = (name: keyof Draft) => ({
    "aria-invalid": !!errors[name] || undefined,
    "aria-describedby": errors[name] ? `svc-${name}-error` : undefined,
  });

  return (
    <>
      <PageHeader
        title={t.title}
        subtitle={t.subtitle}
        action={
          <button type="button" className={`${ui.btn} ${ui.btnPrimary}`} onClick={openNew}>
            {t.add}
          </button>
        }
      />

      <ul className={styles.grid}>
        {list.map((s) => {
          const Icon = icons[s.icon];
          return (
            <li key={s.id} className={`${ui.card} ${styles.card}`}>
              <div className={styles.top}>
                <span className={styles.icon} aria-hidden>
                  <Icon size={22} />
                </span>
                <span className={`${ui.pill} ${s.active ? ui.pillGreen : ui.pillGrey}`}>{s.active ? t.active : t.paused}</span>
              </div>
              <h2 className={styles.title}>{s.title}</h2>
              <p className={styles.desc}>{s.description}</p>
              <div className={styles.foot}>
                <dl className={styles.tiles}>
                  <div className={ui.tile}>
                    <dt className={ui.tileLabel}>{t.from}</dt>
                    <dd className={ui.tileValue}>{t.price(s.startingPrice)}</dd>
                  </div>
                  <div className={ui.tile}>
                    <dt className={ui.tileLabel}>{t.duration}</dt>
                    <dd className={ui.tileValue}>{s.duration}</dd>
                  </div>
                </dl>
                <button type="button" className={ui.linkBtn} onClick={() => openEdit(s)} aria-label={t.editOf(s.title)}>
                  {t.edit}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      {list.length === 0 && <div className={`${ui.card} ${ui.emptyNote}`}>{t.empty}</div>}

      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing === "new" ? t.add : t.dialogEdit} locale={locale}>
        <form className={styles.form} onSubmit={save} noValidate>
          <div className={ui.field}>
            <label htmlFor="svc-title" className={ui.label}>
              {t.type}
            </label>
            <select
              id="svc-title"
              className={`${ui.input} ${errors.title ? ui.inputError : ""}`}
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              {...aria("title")}
            >
              <option value="" disabled>
                {t.typePh}
              </option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            {err("title")}
          </div>

          <div className={ui.field}>
            <label htmlFor="svc-description" className={ui.label}>
              {t.description}
            </label>
            <textarea
              id="svc-description"
              className={`${ui.input} ${styles.textarea} ${errors.description ? ui.inputError : ""}`}
              placeholder={t.descriptionPh}
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              {...aria("description")}
            />
            {err("description")}
          </div>

          <div className={ui.fieldRow}>
            <div className={ui.field}>
              <label htmlFor="svc-startingPrice" className={ui.label}>
                {t.priceLabel}
              </label>
              <input
                id="svc-startingPrice"
                inputMode="numeric"
                className={`${ui.input} ${errors.startingPrice ? ui.inputError : ""}`}
                placeholder={t.pricePh}
                value={draft.startingPrice}
                onChange={(e) => setDraft({ ...draft, startingPrice: e.target.value })}
                {...aria("startingPrice")}
              />
              {err("startingPrice")}
            </div>
            <div className={ui.field}>
              <label htmlFor="svc-duration" className={ui.label}>
                {t.duration}
              </label>
              <input
                id="svc-duration"
                className={`${ui.input} ${errors.duration ? ui.inputError : ""}`}
                placeholder={t.durationPh}
                value={draft.duration}
                onChange={(e) => setDraft({ ...draft, duration: e.target.value })}
                {...aria("duration")}
              />
              {err("duration")}
            </div>
          </div>

          <label className={styles.check}>
            <input type="checkbox" checked={draft.active} onChange={(e) => setDraft({ ...draft, active: e.target.checked })} />
            {t.activeCheck}
          </label>

          <div className={`${ui.dialogActions} ${styles.actions}`}>
            {editing !== "new" && (
              <button type="button" className={styles.delete} onClick={remove}>
                {t.delete}
              </button>
            )}
            <button type="button" className={`${ui.btn} ${ui.btnOutline}`} onClick={() => setEditing(null)}>
              {t.cancel}
            </button>
            <button type="submit" className={`${ui.btn} ${ui.btnPrimary}`}>
              {t.save}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
