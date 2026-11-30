/**
 * The beneficiary dashboard sample data in English: the same IDs as client-dashboard.ts, with the text translated.
 * Later this data comes from the database instead of this file.
 */
import type { AppNotification, Conversation, Offer, SavedProvider } from "./client-dashboard";
import type { Faq } from "@/components/dashboard/SupportCenter";
import type { Account, Pref } from "@/components/dashboard/SettingsForms";

export const offers: Offer[] = [
  {
    id: "o1",
    requestId: "1",
    requestTitle: "Promo video for a new product",
    provider: "Laqta Studio",
    initial: "L",
    kind: "Agency",
    specialty: "Video production",
    price: "SAR 6,500",
    duration: "8 days",
    summary: "We propose a 90-second cinematic video, including scriptwriting, filming, and editing, with two rounds of revisions.",
  },
  {
    id: "o2",
    requestId: "1",
    requestTitle: "Promo video for a new product",
    provider: "Fahad Al-Qahtani",
    initial: "F",
    kind: "Freelancer",
    specialty: "Motion graphics",
    price: "SAR 4,200",
    duration: "10 days",
    summary: "A 2D motion graphics video with a professional voice-over, delivered in sizes for each platform.",
  },
  {
    id: "o3",
    requestId: "1",
    requestTitle: "Promo video for a new product",
    provider: "Ofoq Production Agency",
    initial: "O",
    kind: "Agency",
    specialty: "Video production",
    price: "SAR 9,800",
    duration: "14 days",
    summary: "A full crew filming at your location with professional lighting, plus a 15-second cut for ads.",
  },
  {
    id: "o4",
    requestId: "2",
    requestTitle: "Social media launch campaign",
    provider: "Sada PR",
    initial: "S",
    kind: "Agency",
    specialty: "Public relations",
    price: "SAR 12,000",
    duration: "1 month",
    summary: "A complete launch plan covering content, design, and ad management for one month, with a weekly performance report.",
  },
];

export const savedProviders: SavedProvider[] = [
  { id: "p1", name: "Fahad Al-Qahtani", initial: "F", kind: "Freelancer", specialty: "Motion graphics", city: "Dammam", tags: ["Voice-over", "Motion graphics"], tone: "orange" },
  { id: "p2", name: "Laqta Studio", initial: "L", kind: "Agency", specialty: "Video production", city: "Jeddah", tags: ["Ads", "Promo videos"], tone: "blue" },
  { id: "p3", name: "Reem Al-Otaibi", initial: "R", kind: "Freelancer", specialty: "Photography", city: "Riyadh", tags: ["Event photography", "Product photography"], tone: "orange" },
  { id: "p4", name: "Ofoq Consulting", initial: "O", kind: "Agency", specialty: "Media consulting", city: "Riyadh", tags: ["Performance analysis", "Strategy"], tone: "blue" },
  { id: "p5", name: "Noura Al-Shehri", initial: "N", kind: "Freelancer", specialty: "Content creation", city: "Khobar", tags: ["Social media", "Copywriting"], tone: "orange" },
  { id: "p6", name: "Sada PR", initial: "S", kind: "Agency", specialty: "Public relations", city: "Riyadh", tags: ["Press releases", "Reputation management"], tone: "blue" },
];

export const conversations: Conversation[] = [
  {
    id: "c1",
    name: "Laqta Studio",
    initial: "L",
    tone: "blue",
    requestTitle: "Promo video for a new product",
    lastTime: "10:24 AM",
    unread: false,
    messages: [
      { id: "m1", from: "them", text: "Hi, we've reviewed your request and would be glad to produce the video. Do you have a brand identity ready for the product?", time: "10:12 AM" },
      { id: "m2", from: "me", text: "Hello, yes, the brand identity is ready. I'll send you the files.", time: "10:20 AM" },
      { id: "m3", from: "them", text: "Great. Once we receive them, we'll send you the proposed script within two days.", time: "10:24 AM" },
    ],
  },
  {
    id: "c2",
    name: "Sada PR",
    initial: "S",
    tone: "blue",
    requestTitle: "Social media launch campaign",
    lastTime: "Yesterday",
    unread: true,
    messages: [{ id: "m1", from: "them", text: "We've attached the proposed launch plan.", time: "Yesterday" }],
  },
  {
    id: "c3",
    name: "Fahad Al-Qahtani",
    initial: "F",
    tone: "orange",
    requestTitle: "Promo video for a new product",
    lastTime: "Monday",
    unread: false,
    messages: [{ id: "m1", from: "them", text: "Thank you for reaching out.", time: "Monday" }],
  },
];

export const notifications: AppNotification[] = [
  { id: "n1", icon: "offer", text: "You received a new offer from Laqta Studio on “Promo video for a new product”.", time: "2 hours ago", group: "today", unread: true },
  { id: "n2", icon: "message", text: "New message from Sada PR.", time: "4 hours ago", group: "today", unread: true },
  { id: "n3", icon: "published", text: "Your request “Promo video for a new product” is published and now receiving offers.", time: "Oct 12, 2026", group: "week", unread: false },
  { id: "n4", icon: "deadline", text: "3 days left until the offer deadline on your request.", time: "Oct 10, 2026", group: "week", unread: false },
  { id: "n5", icon: "offer", text: "You received a new offer from Fahad Al-Qahtani.", time: "Oct 9, 2026", group: "week", unread: false },
];

export const faqs: Faq[] = [
  {
    q: "How do I create a new request?",
    a: "From your dashboard, click “Create a new request”, add your project details and the service you need, then publish the request.",
  },
  {
    q: "When will I receive offers?",
    a: "Offers start arriving as soon as you publish the request, and continue until the offer deadline you set. You'll get a notification for every new offer.",
  },
  {
    q: "Can I edit a request after publishing it?",
    a: "Yes. Open the request and click “Edit request”. Providers who already sent offers are notified so they can update their offers if needed.",
  },
  {
    q: "How do I choose the right provider?",
    a: "Compare the offers by price, timeline, and details, review each provider's profile and past work, then click “Choose this provider”.",
  },
  {
    q: "How do I contact a service provider?",
    a: "From the Messages page, you can message any provider who sent an offer on your requests.",
  },
];

export const serviceTypes = [
  "Marketing strategy",
  "Campaign management",
  "Social media management",
  "Content creation",
  "Digital advertising",
  "Media relations",
  "Press releases",
  "Reputation management",
  "Media consulting",
  "Video production",
  "Photography",
  "Motion graphics",
  "Podcasts",
  "Audio production",
];

export const account: Account = { fullName: "Noura Al-Subaie", email: "nora@example.com" };

export const prefs: Pref[] = [
  { key: "offers", title: "New offers", desc: "Notify me when a new offer arrives on my requests.", on: true },
  { key: "messages", title: "Messages", desc: "Notify me when a service provider sends a message.", on: true },
  { key: "newsletter", title: "Newsletter", desc: "Platform news and tips for your media projects.", on: false },
];
