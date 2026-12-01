/**
 * The opportunities in English: the same IDs as opportunities.ts, with the text translated.
 * Later they come from the database instead of this file.
 */
import type { Opportunity } from "./opportunities";

export const opportunities: Opportunity[] = [
  {
    id: "1",
    title: "Social media management for a restaurant",
    category: "Social media management",
    description: "Manage three accounts for three months, including the content plan, design, and publishing.",
    about:
      "Manage three social media accounts for a restaurant for three months, including a monthly content plan, post design, publishing, and replying to comments.",
    requirements: [
      "A monthly content plan that fits the restaurant's brand.",
      "12 post designs per month for each account.",
      "A performance report at the end of each month.",
    ],
    budget: "Not disclosed",
    duration: "3 months",
    deadline: "Oct 30, 2026",
    postedAt: "Posted today",
    offersCount: 3,
    client: { name: "Sufra Restaurant", initial: "S", city: "Jeddah", memberSince: "2026" },
  },
  {
    id: "2",
    title: "Product photography for an online store",
    category: "Photography",
    description: "We need a photo shoot for 40 products on a white background, plus lifestyle shots in natural settings.",
    about:
      "We need a photo shoot for 40 products on a white background, plus lifestyle shots of the products in natural settings that fit the store's brand. The photos will be used on the online store and social media.",
    requirements: [
      "Photograph 40 products on a white background.",
      "Lifestyle shots of the products in natural settings.",
      "Edit the photos and deliver them in high resolution.",
    ],
    budget: "SAR 8,000",
    duration: "10 days",
    deadline: "Oct 25, 2026",
    postedAt: "Posted 2 days ago",
    offersCount: 5,
    client: { name: "Bait Al-Anaqa Store", initial: "B", city: "Riyadh", memberSince: "2025" },
  },
  {
    id: "3",
    title: "Communication plan for an initiative launch",
    category: "Corporate communications",
    description: "Prepare a communication plan and key messages for launching a community initiative.",
    about:
      "Prepare a complete communication plan for launching a community initiative, including key messages, target audience, channels, and a launch timeline.",
    requirements: [
      "Analyze the initiative's target audience.",
      "Write the key messages.",
      "A launch timeline and the proposed channels.",
    ],
    budget: "SAR 20,000",
    duration: "1 month",
    deadline: "Nov 2, 2026",
    postedAt: "Posted 4 days ago",
    offersCount: 2,
    client: { name: "Athar Association", initial: "A", city: "Riyadh", memberSince: "2026" },
  },
  {
    id: "4",
    title: "Motion graphics service explainer",
    category: "Motion graphics",
    description: "A short 60-second video explaining the steps to use the service.",
    about:
      "A short 60-second motion graphics video that explains the steps to use our service in a simple way, with an Arabic voice-over.",
    requirements: [
      "Write and approve the video script.",
      "2D animation in the company's brand identity.",
      "A professional Arabic voice-over.",
    ],
    budget: "SAR 12,000",
    duration: "3 weeks",
    deadline: "Oct 28, 2026",
    postedAt: "Posted 3 days ago",
    offersCount: 6,
    client: { name: "Namaa Company", initial: "N", city: "Dammam", memberSince: "2025" },
  },
  {
    id: "5",
    title: "Website content for a startup",
    category: "Copywriting",
    description: "Write the content of five website pages in a clear, professional tone.",
    about:
      "Write the content of five pages for a startup's website (Home, About, Services, FAQ, Contact) in a clear, professional tone.",
    requirements: ["Write the content of five pages.", "Use keywords for search engines.", "Two rounds of revisions after delivery."],
    budget: "SAR 4,000",
    duration: "2 weeks",
    deadline: "Nov 2, 2026",
    postedAt: "Posted 4 days ago",
    offersCount: 4,
    client: { name: "Madar Company", initial: "M", city: "Riyadh", memberSince: "2026" },
  },
  {
    id: "6",
    title: "Brand identity for a café",
    category: "Graphic design",
    description: "Design a logo, colors, and essential print materials for a new café in Riyadh.",
    about:
      "Design a brand identity for a new café in Riyadh, including the logo, colors, fonts, and essential print materials such as cups and menus.",
    requirements: [
      "Three logo concepts.",
      "A short brand guide (colors and fonts).",
      "Cup and drinks menu designs.",
    ],
    budget: "SAR 7,000",
    duration: "4 weeks",
    deadline: "Nov 5, 2026",
    postedAt: "Posted a week ago",
    offersCount: 9,
    client: { name: "Rukn Café", initial: "R", city: "Riyadh", memberSince: "2026" },
  },
  {
    id: "7",
    title: "Promo video for a new product",
    category: "Video production",
    description: "A 60–90 second video explaining the product idea and its benefits for audiences in Saudi Arabia.",
    about:
      "We need a promo video for a new tech product, 60 to 90 seconds long, explaining the product idea and its benefits for audiences in Saudi Arabia. It will be used on our website and social media.",
    requirements: ["Write and approve the script.", "Filming, editing, and color grading.", "Versions sized for social media."],
    budget: "SAR 15,000",
    duration: "3 weeks",
    deadline: "Oct 30, 2026",
    postedAt: "Posted 5 days ago",
    offersCount: 5,
    client: { name: "Noura Al-Subaie", initial: "N", city: "Riyadh", memberSince: "2026" },
  },
];

export const suggestedOpportunities = opportunities.slice(0, 4);

export const opportunityFilters = [
  { label: "All", match: "" },
  { label: "Video production", match: "Video production" },
  { label: "Photography", match: "Photography" },
  { label: "Motion graphics", match: "Motion graphics" },
  { label: "Copywriting", match: "Copywriting" },
  { label: "Social media", match: "Social media" },
];
