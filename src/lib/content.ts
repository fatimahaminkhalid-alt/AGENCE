/**
 * All the Arabic page text in one place. (The English text is in content.en.ts, with the same names.)
 * To change a word or add a service, edit here only; the components read from this file.
 * Later this data can come from a database or a CMS without changing the components.
 */

import type { IconName } from "@/components/ui/Icon";
import type { SocialName } from "@/components/ui/SocialIcon";

export type Routes = {
  home: string;
  login: string;
  register: string;
  forgotPassword: string;
  registerClient: string;
  registerProvider: string;
  dashboardClient: string;
  dashboardProvider: string;
  privacy: string;
  terms: string;
  // Before launch: every "register" button goes to the interest form in the hero (the role is chosen from the link)
  interest: string;
  interestClient: string;
  interestProvider: string;
};

export const routes: Routes = {
  home: "/",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  registerClient: "/register/client",
  registerProvider: "/register/provider",
  dashboardClient: "/dashboard/client",
  dashboardProvider: "/dashboard/provider",
  privacy: "/privacy",
  terms: "/terms",
  interest: "#interest",
  interestClient: "#interest-client",
  interestProvider: "#interest-provider",
} as const;

export const navLinks = [
  { href: "#home", label: "الرئيسية" },
  { href: "#services", label: "الخدمات" },
  { href: "#how", label: "كيف تعمل المنصة؟" },
  { href: "#contact", label: "تواصل معنا" },
];

/* Language and direction, and the arrow direction for this language (in Arabic the "forward" arrow points left) */
export type LocaleInfo = { lang: string; dir: "rtl" | "ltr"; arrow: IconName; arrowDiagonal: IconName };

export const locale: LocaleInfo = {
  lang: "ar",
  dir: "rtl",
  arrow: "arrowLeft",
  arrowDiagonal: "arrowUpLeft",
};

/* The header text */
export const header = {
  navLabel: "القائمة الرئيسية",
  login: "تسجيل الدخول",
  registerClient: "إنشاء حساب",
  registerProvider: "سجّل كمقدم خدمة",
  interest: "سجّل اهتمامك",
  openMenu: "فتح القائمة",
  closeMenu: "إغلاق القائمة",
  homeLabel: "الصفحة الرئيسية",
  brand: "ايجنس",
  // The link to the other language version
  switchLanguage: { label: "English", short: "EN", href: "/en", lang: "en" },
};

export const hero = {
  title: "كل ما يحتاجه مشروعك الإعلامي في مكان واحد",
  text: "منصة سعودية للخدمات الإعلامية، نربط أصحاب المشاريع بالوكالات والمستقلين المتخصصين. سجّل ليصلك خبر الإطلاق.",
  primary: "سجّل اهتمامك",
  secondary: "كيف تعمل أيجنس؟",
  badge: "أيجنس قريبًا",
};

/* The "register your interest" form in the hero (InterestForm.tsx) */
export const interestForm = {
  title: "سجّل اهتمامك",
  roleLabel: "سجّل بصفتك",
  roles: { client: "عميل", agency: "وكالة", freelancer: "مستقل" },
  emailLabel: "البريد الإلكتروني",
  emailHelp: "سنستخدم بريدك لإشعارك بالإطلاق فقط.",
  privacy: "سياسة الخصوصية",
  submit: "سجّل اهتمامك",
  sending: "جارٍ التسجيل…",
  success: "سجّلنا اهتمامك. سنخبرك عند الإطلاق.",
  duplicate: "بريدك مسجّل لدينا من قبل. سنخبرك عند الإطلاق.",
  successNote: "تابع بريدك الإلكتروني، وسيصلك خبر فتح المنصة أولًا.",
  failure: "تعذّر التسجيل بسبب مشكلة في الاتصال. بياناتك ما زالت هنا، حاول مرة أخرى بعد قليل.",
  notReady: "التسجيل يفتح خلال أيام. شكرًا لاهتمامك، عُد إلينا قريبًا.",
  errors: {
    role: "اختر صفتك: عميل أو وكالة أو مستقل.",
    email: "اكتب بريدك الإلكتروني.",
    emailInvalid: "اكتب بريدًا إلكترونيًا صحيحًا، مثل name@example.com.",
  },
};

export const tickerLabel: string = "مجالات الخدمات";

export const tickerItems = [
  "الإنتاج",
  "التسويق",
  "العلاقات العامة",
  "الاستشارات",
  "إنتاج الفيديو",
  "إدارة الحملات",
  "إدارة السمعة",
];

export const about = {
  eyebrow: "عن ايجنس",
  title: "نربط احتياجك بالخبرة المناسبة",
  paragraphs: [
    "تسهّل عليك ايجنس الوصول إلى الوكالات والمستقلين المتخصصين في الخدمات الإعلامية، دون الحاجة إلى البحث عبر جهات وقنوات متعددة.",
    "أضف تفاصيل مشروعك، استقبل عروض مقدمي الخدمات المهتمين، وقارن بين الخبرات والخيارات قبل اتخاذ قرارك.",
    "كما تتيح المنصة لمقدمي الخدمات مساحة مهنية لعرض خبراتهم وأعمالهم والوصول إلى مشروعات وفرص جديدة.",
  ],
};

export const servicesSection = {
  eyebrow: "مجالات الخدمات",
  title: "خدمات إعلامية لمختلف احتياجات مشروعك",
  description: "اكتشف مقدمي الخدمات المتخصصين في أربعة مجالات إعلامية رئيسية.",
  more: "وأكثر",
  cta: "سجّل اهتمامك",
};

export type Service = { title: string; icon: IconName; items: string[] };

export const services: Service[] = [
  {
    title: "التسويق",
    icon: "megaphone",
    items: ["استراتيجيات التسويق", "إدارة الحملات", "إدارة منصات التواصل الاجتماعي", "صناعة المحتوى", "الإعلانات الرقمية"],
  },
  {
    title: "العلاقات العامة والاتصال",
    icon: "newspaper",
    items: ["العلاقات الإعلامية", "الاتصال المؤسسي", "الحملات الإعلامية", "إدارة السمعة", "البيانات الصحفية"],
  },
  {
    title: "الاستشارات الإعلامية",
    icon: "bulb",
    items: ["بناء الاستراتيجيات الإعلامية", "تحليل الاحتياج", "تطوير الرسائل", "تقييم الأداء الإعلامي"],
  },
  {
    title: "الإنتاج",
    icon: "clapper",
    items: ["إنتاج الفيديو", "التصوير الفوتوغرافي", "البودكاست", "الموشن جرافيك", "الإنتاج الصوتي"],
  },
];

export const howSection = {
  eyebrow: "كيف تعمل ايجنس؟",
  title: "اختر مسارك وابدأ بخطوات واضحة",
  // The introduction (it replaces the "About AGENCE" section, so the same idea isn't told twice)
  intro: "تجمع ايجنس الوكالات والمستقلين المتخصصين في الخدمات الإعلامية في مكان واحد، بدل البحث بين جهات وقنوات متعددة.",
  // The closing line under the two paths, with a button back to the form
  closing: "ايجنس تنطلق قريبًا. سجّل اهتمامك ليصلك خبر الإطلاق أولًا.",
  closingCta: "سجّل اهتمامك",
};

export type Path = {
  badge: string;
  title: string;
  steps: { title: string; text: string }[];
  cta: { label: string; href: string };
  variant: "blue" | "white";
  // From the old "for clients / for providers" section (with the photo), merged into the path
  lead: string;
  image: { src: string; alt: string };
};

export const paths: Path[] = [
  {
    badge: "للمستفيدين",
    title: "لا تشتّت بحثك بين أكثر من جهة",
    lead: "ابدأ من مكان واحد، وتواصل مع وكالات ومستقلين مهتمين بمشروعك.",
    image: { src: "/AGENCE/images/تحديث المستفيد.png", alt: "صورة توضيحية للمستفيدين من منصة ايجنس" },
    variant: "blue",
    steps: [
      { title: "أنشئ طلبك", text: "اختر الخدمة التي تحتاجها، وأضف تفاصيل مشروعك وأهدافه وميزانيته." },
      { title: "استقبل العروض", text: "استقبل عروضًا من وكالات ومستقلين مهتمين بتنفيذ مشروعك." },
      { title: "قارن واختر", text: "راجع العروض والخبرات، واختر مقدم الخدمة المناسب لاحتياجك وميزانيتك." },
    ],
    cta: { label: "سجّل اهتمامك كعميل", href: routes.interestClient },
  },
  {
    badge: "لمقدمي الخدمات",
    title: "حوّل خبرتك إلى فرص جديدة",
    lead: "مستقلًا كنت أو وكالة، اعرض خدماتك وأعمالك وتواصل مع عملاء جدد.",
    image: { src: "/AGENCE/images/تحديث مقدم الخدمة.png", alt: "صورة توضيحية لمقدمي الخدمات على منصة ايجنس" },
    variant: "white",
    steps: [
      { title: "أنشئ ملفك المهني", text: "أضف نبذة عنك، وحدد خدماتك، واعرض نماذج من أعمالك السابقة." },
      { title: "اكتشف الفرص", text: "اطّلع على طلبات الخدمات والمشروعات التي تناسب مجال خبرتك." },
      { title: "قدّم عرضك", text: "أرسل عرضك للمشروعات المناسبة، وابدأ في الوصول إلى مستفيدين جدد." },
    ],
    cta: { label: "سجّل اهتمامك كمقدم خدمة", href: routes.interestProvider },
  },
];

export const audiences = [
  {
    image: { src: "/AGENCE/images/تحديث المستفيد.png", alt: "صورة توضيحية للمستفيدين من منصة ايجنس" },
    eyebrow: "للمستفيدين",
    title: "لا تشتّت بحثك بين أكثر من جهة",
    text: "عندما يحتاج مشروعك إلى خدمة إعلامية، تساعدك ايجنس على بدء البحث من مكان واحد. أنشئ طلبًا يوضح احتياجك، واستقبل عروضًا من وكالات ومستقلين مهتمين بمشروعك، ثم قارن بين الخيارات واختر ما يناسبك.",
    link: { label: "سجّل اهتمامك كعميل", href: routes.interestClient },
  },
  {
    image: { src: "/AGENCE/images/تحديث مقدم الخدمة.png", alt: "صورة توضيحية لمقدمي الخدمات على منصة ايجنس" },
    eyebrow: "لمقدمي الخدمات",
    title: "حوّل خبرتك إلى فرص جديدة",
    text: "سواء كنت مستقلًا أو تمثل وكالة متخصصة في الخدمات الإعلامية، تمنحك ايجنس مساحة لعرض خدماتك وخبراتك وأعمالك السابقة. أنشئ ملفك المهني، اكتشف المشروعات المناسبة لتخصصك، وقدّم عروضك للوصول إلى مستفيدين جدد.",
    link: { label: "سجّل اهتمامك كمقدم خدمة", href: routes.interestProvider },
  },
];

export const contactSection = {
  eyebrow: "تواصل معنا",
  title: "كيف يمكننا مساعدتك؟",
  lead: "تواصل مع فريق ايجنس للاستفسارات العامة، أو الدعم، أو فرص الشراكة، وسنرد عليك عبر بيانات التواصل التي تسجلها في النموذج.",
  socialLabel: "منصات التواصل الاجتماعي",
};

/* The contact form text (the error messages are in lib/contact.ts) */
export const contactForm = {
  fullName: { label: "الاسم الكامل", placeholder: "اكتب اسمك الكامل" },
  email: { label: "البريد الإلكتروني", placeholder: "أدخل بريدك الإلكتروني" },
  phone: { label: "رقم الجوال", placeholder: "أدخل رقم الجوال" },
  inquiryType: { label: "نوع الاستفسار", placeholder: "اختر نوع الاستفسار" },
  subject: { label: "عنوان الرسالة", placeholder: "اكتب عنوانًا مختصرًا لاستفسارك" },
  message: { label: "تفاصيل الرسالة", placeholder: "اكتب تفاصيل استفسارك هنا" },
  success: "تم استلام رسالتك بنجاح. سيتواصل معك فريق ايجنس عبر بيانات التواصل المسجلة.",
  failure: "تعذّر إرسال رسالتك. تحقق من البيانات وحاول مرة أخرى.",
  sending: "جارٍ الإرسال…",
  submit: "إرسال الرسالة",
  requiredNote: "الحقول المعلّمة بـ * مطلوبة.",
  optional: "اختياري",
};

export const cta = {
  title: "ابدأ مع ايجنس",
  text: "سواء كنت تبحث عن خدمة إعلامية أو ترغب في تقديم خدماتك، اختر مسارك وابدأ من مكان واحد.",
  primary: "سجّل اهتمامك كعميل",
  secondary: "سجّل اهتمامك كمقدم خدمة",
  haveAccount: "لديك حساب بالفعل؟",
  login: "تسجيل الدخول",
};

export const contactInfo: { icon: IconName; label: string; value: string }[] = [
  { icon: "mail", label: "البريد الإلكتروني", value: "info@agence.blackpearls.sa" },
  { icon: "phone", label: "واتساب", value: "050 704 2183" }, // the link opens WhatsApp with +966 50 704 2183
];

export const socialLinks: { label: string; icon: SocialName; href: string }[] = [
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/agence.ksa?igsh=dHpuNXU5bHJrN2E1" },
  { label: "X", icon: "x", href: "https://x.com/agenceksa" },
  { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/people/Agence-App/61562006291541/" },
  { label: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@agence.app" },
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/agenceksa/home/" },
];

export const footer = {
  about: "ايجنس منصة سعودية تربط المستفيدين من الخدمات الإعلامية بالوكالات والمستقلين المتخصصين.",
  rights: "جميع الحقوق محفوظة لـ ايجنس © {year}", // {year} is replaced with the current year
  wordmark: "أيجنس", // the large word at the bottom
};

export const footerColumns = [
  {
    title: "المنصة",
    links: [
      { href: "#home", label: "الرئيسية" },
      { href: "#services", label: "الخدمات" },
      { href: "#how", label: "كيف تعمل المنصة؟" },
      { href: "#contact", label: "تواصل معنا" },
    ],
  },
  {
    title: "الحساب",
    links: [
      { href: routes.login, label: "تسجيل الدخول" },
      { href: routes.registerClient, label: "إنشاء حساب مستفيد" },
      { href: routes.registerProvider, label: "التسجيل كمقدم خدمة" },
    ],
  },
  {
    title: "قانوني",
    links: [
      { href: routes.privacy, label: "سياسة الخصوصية" },
    ],
  },
];