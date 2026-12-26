/**
 * All the English page text, with the same names as content.ts (the Arabic text).
 * i18n.ts checks that this file has every name the Arabic file has, so a missing piece shows up as a TypeScript error.
 *
 * English links stay under /en so the language is preserved as visitors navigate.
 */

import type { LocaleInfo, Path, Service } from "./content";
import type { IconName } from "@/components/ui/Icon";

export const routes = {
  home: "/en",
  login: "/en/login",
  register: "/en/register",
  forgotPassword: "/en/forgot-password",
  registerClient: "/en/register/client",
  registerProvider: "/en/register/provider",
  dashboardClient: "/en/dashboard/client",
  dashboardProvider: "/en/dashboard/provider",
  privacy: "/en/privacy",
  terms: "/en/terms",
  interest: "#interest",
  interestClient: "#interest-client",
  interestProvider: "#interest-provider",
} as const;

export const locale: LocaleInfo = {
  lang: "en",
  dir: "ltr",
  arrow: "arrowRight",
  arrowDiagonal: "arrowUpRight",
};

export const header = {
  navLabel: "Main menu",
  login: "Log in",
  registerClient: "Create account",
  registerProvider: "Join as a provider",
  interest: "Join the waitlist",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  homeLabel: "Home",
  brand: "AGENCE",
  switchLanguage: { label: "العربية", short: "ع", href: "/", lang: "ar" },
};

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#contact", label: "Contact us" },
];

export const hero = {
  title: "Everything your media project needs, in one place",
  text: "A Saudi platform for media services: we connect project owners with specialized agencies and freelancers. Sign up to hear when we launch.",
  primary: "Join the waitlist",
  secondary: "How AGENCE works",
  badge: "AGENCE soon",
};

/* The "register your interest" form in the hero (InterestForm.tsx) */
export const interestForm = {
  title: "Join the waitlist",
  roleLabel: "Sign up as",
  roles: { client: "Client", agency: "Agency", freelancer: "Freelancer" },
  emailLabel: "Email",
  emailHelp: "We'll only use your email to tell you when we launch.",
  privacy: "Privacy policy",
  submit: "Join the waitlist",
  sending: "Signing you up…",
  success: "You're on the list. We'll email you when AGENCE launches.",
  duplicate: "This email is already on the list. We'll email you when AGENCE launches.",
  successNote: "Keep an eye on your inbox: you'll be among the first to hear when the platform opens.",
  failure: "We couldn't sign you up because of a connection problem. Your details are still here, so try again in a moment.",
  notReady: "Sign-ups open in a few days. Thanks for your interest, and come back soon.",
  errors: {
    role: "Choose your role: client, agency or freelancer.",
    email: "Enter your email.",
    emailInvalid: "Enter a valid email, like name@example.com.",
  },
};

export const tickerLabel: string = "Service areas";

export const tickerItems = [
  "Production",
  "Marketing",
  "Public relations",
  "Consulting",
  "Video production",
  "Campaign management",
  "Reputation management",
];

export const about = {
  eyebrow: "About AGENCE",
  title: "We match your needs with the right expertise",
  paragraphs: [
    "AGENCE gives you direct access to agencies and freelancers who specialize in media services, without searching across many sources and channels.",
    "Add your project details, receive offers from interested providers, and compare their experience and options before you decide.",
    "The platform also gives service providers a professional space to showcase their expertise and work, and to reach new projects and opportunities.",
  ],
};

export const servicesSection = {
  eyebrow: "Service areas",
  title: "Media services for every need of your project",
  description: "Discover specialized providers across four core media fields.",
  more: "And more",
  cta: "Join the waitlist",
};

export const services: Service[] = [
  {
    title: "Marketing",
    icon: "megaphone",
    items: ["Marketing strategy", "Campaign management", "Social media management", "Content creation", "Digital advertising"],
  },
  {
    title: "PR & Communications",
    icon: "newspaper",
    items: ["Media relations", "Corporate communications", "Media campaigns", "Reputation management", "Press releases"],
  },
  {
    title: "Media Consulting",
    icon: "bulb",
    items: ["Media strategy", "Needs analysis", "Message development", "Media performance evaluation"],
  },
  {
    title: "Production",
    icon: "clapper",
    items: ["Video production", "Photography", "Podcasts", "Motion graphics", "Audio production"],
  },
];

export const howSection = {
  eyebrow: "How does AGENCE work?",
  title: "Choose your path and start with clear steps",
  // The introduction (it replaces the "About AGENCE" section, so the same idea isn't told twice)
  intro: "AGENCE brings agencies and freelancers who specialize in media services together in one place, so you don't have to search across many sources and channels.",
  // The closing line under the two paths, with a button back to the form
  closing: "AGENCE is launching soon. Join the waitlist to be the first to hear when we launch.",
  closingCta: "Join the waitlist",
};

export const paths: Path[] = [
  {
    badge: "For clients",
    title: "Stop searching across multiple places",
    lead: "Start in one place, and connect with agencies and freelancers interested in your project.",
    image: { src: "/AGENCE/images/تحديث المستفيد.png", alt: "Illustration of clients using the AGENCE platform" },
    variant: "blue",
    steps: [
      { title: "Create your request", text: "Choose the service you need, and add your project details, goals, and budget." },
      { title: "Receive offers", text: "Get offers from agencies and freelancers interested in delivering your project." },
      { title: "Compare and choose", text: "Review the offers and experience, and choose the provider that fits your needs and budget." },
    ],
    cta: { label: "Join the waitlist as a client", href: routes.interestClient },
  },
  {
    badge: "For service providers",
    title: "Turn your expertise into new opportunities",
    lead: "Freelancer or agency, showcase your services and work, and connect with new clients.",
    image: { src: "/AGENCE/images/تحديث مقدم الخدمة.png", alt: "Illustration of service providers on the AGENCE platform" },
    variant: "white",
    steps: [
      { title: "Build your profile", text: "Add a short bio, list your services, and showcase samples of your past work." },
      { title: "Discover opportunities", text: "Browse service requests and projects that match your expertise." },
      { title: "Submit your offer", text: "Send offers on the right projects and start reaching new clients." },
    ],
    cta: { label: "Join the waitlist as a provider", href: routes.interestProvider },
  },
];

export const audiences = [
  {
    image: { src: "/AGENCE/images/تحديث المستفيد.png", alt: "Illustration of clients using the AGENCE platform" },
    eyebrow: "For clients",
    title: "Stop searching across multiple places",
    text: "When your project needs a media service, AGENCE helps you start your search in one place. Create a request that explains what you need, receive offers from agencies and freelancers interested in your project, then compare your options and choose what suits you.",
    link: { label: "Join the waitlist as a client", href: routes.interestClient },
  },
  {
    image: { src: "/AGENCE/images/تحديث مقدم الخدمة.png", alt: "Illustration of service providers on the AGENCE platform" },
    eyebrow: "For service providers",
    title: "Turn your expertise into new opportunities",
    text: "Whether you're a freelancer or part of an agency specializing in media services, AGENCE gives you a space to showcase your services, expertise, and past work. Build your professional profile, discover projects that match your specialty, and submit offers to reach new clients.",
    link: { label: "Join the waitlist as a provider", href: routes.interestProvider },
  },
];

export const contactSection = {
  eyebrow: "Contact us",
  title: "How can we help you?",
  lead: "Reach out to the AGENCE team for general inquiries, support, or partnership opportunities, and we'll get back to you using the contact details you enter in the form.",
  socialLabel: "Social media",
};

export const contactForm = {
  fullName: { label: "Full name", placeholder: "Enter your full name" },
  email: { label: "Email", placeholder: "Enter your email address" },
  phone: { label: "Mobile number", placeholder: "Enter your mobile number" },
  inquiryType: { label: "Inquiry type", placeholder: "Select an inquiry type" },
  subject: { label: "Subject", placeholder: "Write a short subject for your inquiry" },
  message: { label: "Message", placeholder: "Write the details of your inquiry here" },
  success: "We've received your message. The AGENCE team will contact you using the details you provided.",
  failure: "We couldn't send your message. Check your details and try again.",
  sending: "Sending…",
  submit: "Send message",
  requiredNote: "Fields marked with * are required.",
  optional: "optional",
};

export const cta = {
  title: "Get started with AGENCE",
  text: "Whether you're looking for a media service or want to offer your services, choose your path and start in one place.",
  primary: "Join the waitlist as a client",
  secondary: "Join the waitlist as a provider",
  haveAccount: "Already have an account?",
  login: "Log in",
};

export const contactInfo: { icon: IconName; label: string; value: string }[] = [
  { icon: "mail", label: "Email", value: "info@agence.blackpearls.sa" },
  { icon: "phone", label: "WhatsApp", value: "050 704 2183" }, // the link opens WhatsApp with +966 50 704 2183
];

export { socialLinks } from "./content";

export const footer = {
  about: "AGENCE is a Saudi platform that connects people who need media services with specialized agencies and freelancers.",
  rights: "© {year} AGENCE. All rights reserved.",
  wordmark: "AGENCE",
};

export const footerColumns = [
  {
    title: "Platform",
    links: [
      { href: "#home", label: "Home" },
      { href: "#services", label: "Services" },
      { href: "#how", label: "How it works" },
      { href: "#contact", label: "Contact us" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: routes.login, label: "Log in" },
      { href: routes.registerClient, label: "Create a client account" },
      { href: routes.registerProvider, label: "Join as a provider" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: routes.privacy, label: "Privacy policy" },
    ],
  },
];