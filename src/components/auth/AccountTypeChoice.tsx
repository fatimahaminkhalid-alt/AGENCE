import Link from "next/link";
import { responsiveImage } from "@/lib/images";
import styles from "./AccountTypeChoice.module.css";
import { getContent, type Locale } from "@/lib/i18n";

const arabicOptions = [
  {
    image: { src: "/AGENCE/images/تحديث المستفيد.png", alt: "صورة توضيحية للمستفيدين من منصة ايجنس" },
    title: "أبحث عن خدمة إعلامية",
    text: "أنشئ طلباتك، استقبل العروض، وقارن بين مقدمي الخدمات.",
    cta: "إنشاء حساب مستفيد",
    primary: true,
  },
  {
    image: { src: "/AGENCE/images/تحديث مقدم الخدمة.png", alt: "صورة توضيحية لمقدمي الخدمات على منصة ايجنس" },
    title: "أقدم خدمات إعلامية",
    text: "اعرض خدماتك وأعمالك، واكتشف المشروعات المناسبة لتخصصك.",
    cta: "إنشاء حساب مقدم خدمة",
    primary: false,
  },
];

const englishOptions = [
  {
    image: { src: "/AGENCE/images/تحديث المستفيد.png", alt: "Illustration for clients using AGENCE" },
    title: "I need media services",
    text: "Create requests, receive offers, and compare service providers.",
    cta: "Create a client account",
    primary: true,
  },
  {
    image: { src: "/AGENCE/images/تحديث مقدم الخدمة.png", alt: "Illustration for service providers on AGENCE" },
    title: "I provide media services",
    text: "Showcase your services and work, and find projects that match your expertise.",
    cta: "Create a provider account",
    primary: false,
  },
];

export function AccountTypeChoice({ locale = "ar" }: { locale?: Locale }) {
  const isEnglish = locale === "en";
  const { routes } = getContent(locale);
  const options = (isEnglish ? englishOptions : arabicOptions).map((option, index) => ({
    ...option,
    href: index === 0 ? routes.registerClient : routes.registerProvider,
  }));

  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>
        {isEnglish ? "How would you like to use AGENCE?" : "كيف ترغب في استخدام ايجنس؟"}
      </h1>
      <p className={styles.sub}>{isEnglish ? "Choose the account type that suits you to continue." : "اختر نوع الحساب المناسب لك لإكمال التسجيل."}</p>

      <div className={styles.grid}>
        {options.map((o) => (
          <article key={o.href} className={styles.card}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              {...responsiveImage(o.image.src)}
              alt={o.image.alt}
              sizes="(max-width: 760px) 100vw, 480px"
              decoding="async"
              className={styles.img}
            />
            <div className={styles.body}>
              <h2 className={styles.cardTitle}>{o.title}</h2>
              <p className={styles.cardText}>{o.text}</p>
              <Link href={o.href} className={`btn btn--pill ${o.primary ? "btn--primary" : styles.outline} ${styles.cta}`}>
                {o.cta}
              </Link>
            </div>
          </article>
        ))}
      </div>

      <p className={styles.switch}>
        {isEnglish ? "Already have an account?" : "لديك حساب بالفعل؟"} <Link href={routes.login}>{isEnglish ? "Sign in" : "تسجيل الدخول"}</Link>
      </p>
    </div>
  );
}