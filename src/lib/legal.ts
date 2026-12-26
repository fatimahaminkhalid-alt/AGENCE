/**
 * The privacy policy text, in Arabic and English (the pages /privacy and /en/privacy).
 * This is the pre-launch version: it covers the "register your interest" list and the contact form only.
 * Review it with the team (or a lawyer) before publishing, and update it when accounts open.
 */

import type { Locale } from "@/lib/i18n";

export type LegalSection = { title: string; body: string[] };

export type LegalDoc = {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  backHome: string;
  otherLanguage: string;
};

const ar: LegalDoc = {
  title: "سياسة الخصوصية",
  updated: "آخر تحديث: 23 ديسمبر 2026",
  intro:
    "توضح هذه السياسة البيانات التي تجمعها أيجنس قبل إطلاق المنصة، ولماذا نجمعها، وكيف يمكنك طلب حذفها.",
  sections: [
    {
      title: "البيانات التي نجمعها",
      body: [
        "عند تسجيل اهتمامك: بريدك الإلكتروني، وصفتك (عميل أو وكالة أو مستقل)، ولغة الصفحة، ووقت التسجيل، ومصدر الزيارة إن وُجد (مثل اسم الحملة).",
        "عند مراسلتنا من نموذج التواصل: الاسم والبريد ورقم الجوال ونوع الاستفسار ونص الرسالة.",
        "لا نطلب كلمة مرور ولا بيانات دفع في هذه المرحلة.",
      ],
    },
    {
      title: "كيف نستخدمها",
      body: [
        "نستخدم بريدك لإشعارك عند إطلاق أيجنس، ونستخدم صفتك لنعرف اهتمام كل فئة بالمنصة.",
        "نستخدم بيانات نموذج التواصل للرد على استفسارك فقط، ولا نضيفها إلى قائمة الإطلاق.",
        "لا نبيع بياناتك ولا نشاركها مع جهات أخرى لأغراض تسويقية.",
      ],
    },
    {
      title: "التخزين والمدة",
      body: [
        "نحفظ البيانات لدى مزوّد خدمة حفظ يعمل لصالحنا، ولا يصل إليها إلا فريق أيجنس.",
        "نحتفظ بها حتى الإطلاق وبدء الحسابات، أو حتى تطلب حذفها، أيهما أقرب.",
      ],
    },
    {
      title: "حقوقك",
      body: [
        "يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها في أي وقت بمراسلتنا على info@agence.blackpearls.sa، وسنرد خلال مدة معقولة.",
      ],
    },
    {
      title: "التحليلات",
      body: [
        "قد نقيس عدد الزيارات والتسجيلات لتحسين الحملة، دون إرسال بريدك أو رقمك إلى أدوات التحليل.",
      ],
    },
  ],
  backHome: "العودة إلى الصفحة الرئيسية",
  otherLanguage: "English",
};

const en: LegalDoc = {
  title: "Privacy policy",
  updated: "Last updated: December 23, 2026",
  intro:
    "This policy explains what data AGENCE collects before the platform launches, why we collect it, and how you can ask us to delete it.",
  sections: [
    {
      title: "What we collect",
      body: [
        "When you join the waitlist: your email, your role (client, agency or freelancer), the page language, the time you signed up, and the visit source if there is one (such as a campaign name).",
        "When you message us through the contact form: your name, email, phone number, inquiry type and message.",
        "We don't ask for a password or payment details at this stage.",
      ],
    },
    {
      title: "How we use it",
      body: [
        "We use your email to tell you when AGENCE launches, and your role to understand interest from each group.",
        "We use contact form details only to answer your inquiry, and we don't add them to the launch list.",
        "We don't sell your data or share it with others for marketing.",
      ],
    },
    {
      title: "Storage and retention",
      body: [
        "We keep the data with a storage provider that works on our behalf, and only the AGENCE team can access it.",
        "We keep it until launch and the opening of accounts, or until you ask us to delete it, whichever comes first.",
      ],
    },
    {
      title: "Your rights",
      body: [
        "You can ask to see, correct or delete your data at any time by emailing info@agence.blackpearls.sa, and we'll reply within a reasonable time.",
      ],
    },
    {
      title: "Analytics",
      body: [
        "We may count visits and sign-ups to improve the campaign, without sending your email or phone number to analytics tools.",
      ],
    },
  ],
  backHome: "Back to the home page",
  otherLanguage: "العربية",
};

export const getPrivacy = (locale: Locale): LegalDoc => (locale === "en" ? en : ar);
