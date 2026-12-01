/**
 * The service provider dashboard sample data in English: the same IDs as provider-dashboard.ts, with the text translated.
 * Later this data comes from the database instead of this file.
 */
import type { AppNotification, Conversation } from "./client-dashboard";
import type { Project, Proposal, Service, Work } from "./provider-dashboard";
import type { Faq } from "@/components/dashboard/SupportCenter";
import type { Account, Pref } from "@/components/dashboard/SettingsForms";

export { proposalStats, workKinds } from "./provider-dashboard";

export const provider = {
  name: "Khalid Al-Otaibi",
  firstName: "Khalid",
  initial: "K",
  kind: "Freelancer",
  headline: "Photographer and ad director",
  city: "Riyadh",
  website: "",
  bio: "",
  specialties: ["Photography", "Motion graphics", "Video production"],
};

export const proposals: Proposal[] = [
  { id: "pr1", opportunityId: "7", title: "Promo video for a new product", client: "Noura Al-Subaie", submittedAt: "Oct 20, 2026", status: "accepted", price: "SAR 6,500" },
  { id: "pr2", opportunityId: "2", title: "Product photography for an online store", client: "Bait Al-Anaqa Store", submittedAt: "Oct 24, 2026", status: "review", price: "SAR 7,500" },
  { id: "pr3", opportunityId: "1", title: "Social media management for a restaurant", client: "Sufra Restaurant", submittedAt: "Oct 26, 2026", status: "review", price: "SAR 9,000" },
  { id: "pr4", opportunityId: "6", title: "Brand identity for a café", client: "Rukn Café", submittedAt: "Oct 18, 2026", status: "rejected", price: "SAR 6,000" },
];

export const projects: Project[] = [
  { id: "pj1", title: "Promo video for a new product", client: "Noura Al-Subaie", status: "inProgress", progress: 40, dueDate: "Nov 18, 2026", value: "SAR 6,500" },
  { id: "pj2", title: "Motion graphics service explainer", client: "Namaa Company", status: "awaitingReview", progress: 85, dueDate: "Nov 14, 2026", value: "SAR 6,000" },
  { id: "pj3", title: "Exhibition opening event photography", client: "Madar Company", status: "completed", progress: 100, dueDate: "Oct 2, 2026", value: "SAR 5,500" },
  { id: "pj4", title: "Ramadan ad for a restaurant", client: "Sufra Restaurant", status: "completed", progress: 100, dueDate: "Feb 20, 2026", value: "SAR 9,000" },
  { id: "pj5", title: "Perfume collection photo shoot", client: "Bait Al-Anaqa Store", status: "completed", progress: 100, dueDate: "Jan 12, 2026", value: "SAR 4,000" },
  { id: "pj6", title: "Delivery app launch video", client: "Namaa Company", status: "completed", progress: 100, dueDate: "Dec 5, 2025", value: "SAR 11,000" },
  { id: "pj7", title: "Tech conference coverage", client: "Athar Association", status: "completed", progress: 100, dueDate: "Nov 18, 2025", value: "SAR 7,000" },
];

export const services: Service[] = [
  { id: "s1", title: "Photography", icon: "camera", description: "Product, event, and portrait photography with professional lighting and full editing.", startingPrice: "3,000", duration: "From 5 days", active: true },
  { id: "s2", title: "Video production", icon: "video", description: "Promo and ad videos, from scriptwriting to the final edit.", startingPrice: "12,000", duration: "From 3 weeks", active: true },
  { id: "s3", title: "Copywriting", icon: "pen", description: "Scripts, ad copy, and content for social media.", startingPrice: "2,000", duration: "From 5 days", active: false },
  { id: "s4", title: "Motion graphics", icon: "motion", description: "Short explainer videos and animations that simplify your idea.", startingPrice: "5,000", duration: "From 2 weeks", active: true },
];

export const works: Work[] = [
  { id: "w1", title: "Motion graphics for an education platform", kind: "motion", year: "2025", cover: "linear-gradient(135deg, #3b1cf0 0%, #b9adf7 50%, #fbf8f8 100%)" },
  { id: "w2", title: "Perfume collection photo shoot", kind: "photo", year: "2026", cover: "linear-gradient(135deg, #ec7a1e 0%, #f6c9a2 45%, #fbf8f8 100%)" },
  { id: "w3", title: "Delivery app launch video", kind: "video", year: "2026", cover: "linear-gradient(135deg, #3b1cf0 0%, #b46e8f 50%, #f0913f 100%)" },
  { id: "w4", title: "Service explainer video", kind: "motion", year: "2024", cover: "linear-gradient(135deg, #3b1cf0 0%, #3d3a6e 55%, #4a4a4a 100%)" },
  { id: "w5", title: "Ramadan ad for a restaurant", kind: "video", year: "2025", cover: "linear-gradient(135deg, #ec7a1e 0%, #8a52c8 50%, #5a3df0 100%)" },
  { id: "w6", title: "Tech conference coverage", kind: "photo", year: "2025", cover: "linear-gradient(135deg, #222 0%, #3e2fae 55%, #5b45f2 100%)" },
];

export const providerConversations: Conversation[] = [
  {
    id: "c1",
    name: "Noura Al-Subaie",
    initial: "N",
    tone: "blue",
    requestTitle: "Promo video for a new product",
    lastTime: "10:24 AM",
    unread: false,
    messages: [
      { id: "m1", from: "them", text: "Hi, I've reviewed your offer and would like to know the delivery stages in detail.", time: "10:12 AM" },
      { id: "m2", from: "me", text: "Hello! We start with the script, then filming and editing, and we'll send you each stage for review.", time: "10:20 AM" },
      { id: "m3", from: "them", text: "Great, I'll send you the brand files today.", time: "10:24 AM" },
    ],
  },
  {
    id: "c2",
    name: "Namaa Company",
    initial: "N",
    tone: "blue",
    requestTitle: "Motion graphics service explainer",
    lastTime: "Yesterday",
    unread: true,
    messages: [{ id: "m1", from: "them", text: "Could you add English subtitles to the video?", time: "Yesterday" }],
  },
  {
    id: "c3",
    name: "Bait Al-Anaqa Store",
    initial: "B",
    tone: "orange",
    requestTitle: "Product photography for an online store",
    lastTime: "Monday",
    unread: false,
    messages: [{ id: "m1", from: "them", text: "We like your offer. When can you start?", time: "Monday" }],
  },
];

export const providerNotifications: AppNotification[] = [
  { id: "n1", icon: "offer", text: "Your offer on “Promo video for a new product” was accepted. You can start the work.", time: "2 hours ago", group: "today", unread: true },
  { id: "n2", icon: "message", text: "New message from Noura Al-Subaie.", time: "4 hours ago", group: "today", unread: true },
  { id: "n3", icon: "published", text: "A new opportunity matches your specialty: “Product photography for an online store”.", time: "Oct 12, 2026", group: "week", unread: false },
  { id: "n4", icon: "deadline", text: "2 days left to submit an offer on “Social media management for a restaurant”.", time: "Oct 10, 2026", group: "week", unread: false },
  { id: "n5", icon: "offer", text: "Your offer on “Brand identity for a café” wasn't accepted.", time: "Oct 9, 2026", group: "week", unread: false },
];

export const providerAccount: Account = { fullName: "Khalid Al-Otaibi", email: "khalid@example.com" };

export const providerPrefs: Pref[] = [
  { key: "opportunities", title: "New opportunities", desc: "Notify me when an opportunity matching my specialty is posted.", on: true },
  { key: "messages", title: "Messages", desc: "Notify me when a client sends a message.", on: true },
  { key: "newsletter", title: "Newsletter", desc: "Platform news and tips to grow your business.", on: false },
];

export const providerFaqs: Faq[] = [
  {
    q: "How do I submit an offer on an opportunity?",
    a: "Open the opportunity from “Opportunities”, enter the offer amount, timeline, and description, then click “Submit offer”.",
  },
  {
    q: "How do I know my offer was accepted?",
    a: "You'll get a notification as soon as your offer is accepted. Its status changes to “Accepted” in “My proposals”, and the project appears in “My projects”.",
  },
  {
    q: "Can I edit my offer after submitting it?",
    a: "Yes, you can edit your offer while it's under review and before the opportunity's deadline.",
  },
  {
    q: "How do I add my work to the portfolio?",
    a: "On the “Portfolio” page, click “Add work”, enter the title, type, and year, and attach its images or video.",
  },
  {
    q: "How do I contact a client?",
    a: "From the Messages page, you can message clients whose opportunities you've submitted offers on, or whose projects you're working on.",
  },
];
