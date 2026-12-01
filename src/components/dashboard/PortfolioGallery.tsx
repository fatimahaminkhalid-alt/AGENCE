"use client";

/**
 * "معرض الأعمال" page: type filters + a 3-column grid + the "أضف عملًا" window.
 * Until real images are added, each card shows a gradient cover from the design with the work type icon.
 * When you add a work with an image, the image is shown as its cover (demo: it disappears on reload, until there's a database).
 */

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Camera, CirclePlay, Video } from "lucide-react";
import { workKinds, type Work, type WorkKind } from "@/lib/provider-dashboard";
import type { Locale } from "@/lib/i18n";
import { getProviderText } from "@/lib/provider-i18n";
import PageHeader from "./PageHeader";
import Modal from "./Modal";
import ui from "./ui.module.css";
import styles from "./PortfolioGallery.module.css";

const icons: Record<WorkKind, typeof Camera> = {
  video: Video,
  photo: Camera,
  motion: CirclePlay,
};

type GalleryWork = Work & { image?: string };
const blank = { title: "", category: "" as WorkKind | "", year: String(new Date().getFullYear()) };
type Errors = Partial<Record<"title" | "category" | "year", string>>;

export default function PortfolioGallery({ works, locale = "ar" }: { works: Work[]; locale?: Locale }) {
  const t = getProviderText(locale).portfolio;
  const [list, setList] = useState<GalleryWork[]>(works);
  const [filter, setFilter] = useState<WorkKind | "all">("all");
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState(blank);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});

  // Free the memory of the image previews when leaving the page
  const previews = useRef<string[]>([]);
  useEffect(() => () => previews.current.forEach((url) => URL.revokeObjectURL(url)), []);

  const shown = filter === "all" ? list : list.filter((w) => w.kind === filter);

  function openAdd() {
    setDraft(blank);
    setFile(null);
    setErrors({});
    setAdding(true);
  }

  function save(e: FormEvent) {
    e.preventDefault();
    const er: Errors = {};
    if (draft.title.trim().length < 3) er.title = t.errTitle;
    if (!draft.category) er.category = t.errKind;
    if (!/^(19|20)\d{2}$/.test(draft.year)) er.year = t.errYear;
    setErrors(er);
    if (Object.keys(er).length) return;

    const image = file && file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined;
    if (image) previews.current.push(image);
    setList((l) => [
      {
        id: `w${Date.now()}`,
        title: draft.title.trim(),
        kind: draft.category as WorkKind,
        year: draft.year,
        cover: "linear-gradient(135deg, #3b1cf0 0%, #b9adf7 50%, #fbf8f8 100%)",
        image,
      },
      ...l,
    ]);
    setFilter("all");
    setAdding(false);
  }

  const aria = (name: keyof Errors) => ({
    "aria-invalid": !!errors[name] || undefined,
    "aria-describedby": errors[name] ? `work-${name}-error` : undefined,
  });
  const err = (name: keyof Errors) =>
    errors[name] && (
      <p id={`work-${name}-error`} className={ui.error}>
        {errors[name]}
      </p>
    );

  return (
    <>
      <PageHeader
        title={t.title}
        subtitle={t.subtitle}
        action={
          <button type="button" className={`${ui.btn} ${ui.btnPrimary}`} onClick={openAdd}>
            {t.add}
          </button>
        }
      />

      <div className={ui.chips} role="group" aria-label={t.filterLabel}>
        <button type="button" className={ui.chip} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          {t.all}
        </button>
        {workKinds.map((k) => (
          <button key={k} type="button" className={ui.chip} aria-pressed={filter === k} onClick={() => setFilter(k)}>
            {t.kinds[k]}
          </button>
        ))}
      </div>

      <ul className={styles.grid}>
        {shown.map((w) => {
          const Icon = icons[w.kind];
          return (
            <li key={w.id} className={`${ui.card} ${styles.card}`}>
              <div
                className={styles.cover}
                style={w.image ? { backgroundImage: `url(${w.image})` } : { backgroundImage: w.cover }}
              >
                {!w.image && (
                  <span className={styles.play} aria-hidden>
                    <Icon size={22} />
                  </span>
                )}
              </div>
              <div className={styles.body}>
                <h2 className={styles.title}>{w.title}</h2>
                <p className={styles.meta}>
                  {t.kinds[w.kind]} · {w.year}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && <div className={`${ui.card} ${ui.emptyNote}`}>{t.empty}</div>}

      <Modal open={adding} onClose={() => setAdding(false)} title={t.add} locale={locale}>
        <form className={styles.form} onSubmit={save} noValidate>
          <div className={ui.field}>
            <label htmlFor="work-title" className={ui.label}>
              {t.workTitle}
            </label>
            <input
              id="work-title"
              className={`${ui.input} ${errors.title ? ui.inputError : ""}`}
              placeholder={t.workTitlePh}
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              {...aria("title")}
            />
            {err("title")}
          </div>
          <div className={ui.fieldRow}>
            <div className={ui.field}>
              <label htmlFor="work-category" className={ui.label}>
                {t.kind}
              </label>
              <select
                id="work-category"
                className={`${ui.input} ${errors.category ? ui.inputError : ""}`}
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value as WorkKind })}
                {...aria("category")}
              >
                <option value="" disabled>
                  {t.kindPh}
                </option>
                {workKinds.map((k) => (
                  <option key={k} value={k}>
                    {t.kinds[k]}
                  </option>
                ))}
              </select>
              {err("category")}
            </div>
            <div className={ui.field}>
              <label htmlFor="work-year" className={ui.label}>
                {t.year}
              </label>
              <input
                id="work-year"
                inputMode="numeric"
                maxLength={4}
                className={`${ui.input} ${errors.year ? ui.inputError : ""}`}
                value={draft.year}
                onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                {...aria("year")}
              />
              {err("year")}
            </div>
          </div>
          <div className={ui.field}>
            <label htmlFor="work-file" className={ui.label}>
              {t.file}
            </label>
            <input
              id="work-file"
              type="file"
              accept="image/*,video/*"
              className={`${ui.input} ${styles.fileInput}`}
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </div>
          <div className={ui.dialogActions}>
            <button type="button" className={`${ui.btn} ${ui.btnOutline}`} onClick={() => setAdding(false)}>
              {t.cancel}
            </button>
            <button type="submit" className={`${ui.btn} ${ui.btnPrimary}`}>
              {t.submit}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
