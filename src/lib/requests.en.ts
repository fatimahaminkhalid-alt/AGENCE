/**
 * The sample requests in English: the same IDs and statuses as requests.ts, with the text translated.
 * When you connect a database, this file goes away and the request text comes from the database.
 */
import type { ServiceRequest } from "./requests";

export const requests: ServiceRequest[] = [
  {
    id: "1",
    title: "Promo video for a new product",
    category: "Video production",
    status: "receiving",
    publishedAt: "Oct 12, 2026",
    offersCount: 5,
    updatedAt: "2 hours ago",
    description:
      "We need a promo video for a new tech product, 60 to 90 seconds long, explaining the product idea and its benefits for audiences in Saudi Arabia. It will be used on our website and social media.",
    budget: "SAR 15,000",
    duration: "3 weeks",
    deadline: "Oct 30, 2026",
  },
  {
    id: "2",
    title: "Social media launch campaign",
    category: "Campaign management",
    status: "selected",
    publishedAt: "Oct 3, 2026",
    offersCount: 8,
    updatedAt: "Yesterday",
    description:
      "We're launching a new brand and need a full one-month social media campaign, including content, design, and ad management.",
    budget: "SAR 12,000",
    duration: "1 month",
    deadline: "Oct 20, 2026",
  },
  {
    id: "3",
    title: "Press release for a new branch opening",
    category: "Press releases",
    status: "draft",
    publishedAt: null,
    offersCount: 0,
    updatedAt: "3 days ago",
    description: "A press release announcing the opening of our new branch in Jeddah, distributed to local newspapers and news websites.",
    budget: "SAR 3,000",
    duration: "1 week",
    deadline: null,
  },
];
