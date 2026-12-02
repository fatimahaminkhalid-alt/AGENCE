"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Bell, Briefcase, Folder, HelpCircle, ImageIcon, Languages, MessageSquare,
  Search, Send, SlidersHorizontal, User,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { dashPath, getDashText } from "@/lib/dashboard-i18n";
import { getProviderText } from "@/lib/provider-i18n";
import styles from "./Sidebar.module.css";

/* The labels come from provider-i18n.ts (sidebar), in the page's language */
const main = [
  { href: "/dashboard/provider", key: "opportunities", icon: Search },
  { href: "/dashboard/provider/proposals", key: "proposals", icon: Send },
  { href: "/dashboard/provider/projects", key: "projects", icon: Folder },
  { href: "/dashboard/provider/services", key: "services", icon: Briefcase },
  { href: "/dashboard/provider/portfolio", key: "portfolio", icon: ImageIcon },
  { href: "/dashboard/provider/messages", key: "messages", icon: MessageSquare },
  { href: "/dashboard/provider/notifications", key: "notifications", icon: Bell },
  { href: "/dashboard/provider/profile", key: "profile", icon: User },
] as const;

const bottom = [
  { href: "/dashboard/provider/settings", key: "settings", icon: SlidersHorizontal },
  { href: "/dashboard/provider/support", key: "support", icon: HelpCircle },
] as const;

// GitHub Pages is static-only; use full-page links instead of requesting unavailable RSC payloads.
const withBasePath = (href: string) => `/AGENCE${href}`;

/** Is the link active? "الفرص المتاحة" also stays active in the opportunities list and the opportunity details */
function isActive(pathname: string, href: string, home: string) {
  const path = pathname.replace(/\/$/, "") || "/"; // trailingSlash in next.config adds "/" at the end
  if (href === home) return path === home || path.startsWith(`${home}/opportunities`);
  return path === href || path.startsWith(`${href}/`);
}

export default function ProviderSidebar({ locale = "ar" }: { locale?: Locale }) {
  const pathname = usePathname();
  const t = getDashText(locale);
  const labels = getProviderText(locale).sidebar;
  const home = dashPath(locale, "/dashboard/provider");

  // The same page in the other language (the same way as the beneficiary sidebar)
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const switchHref =
    locale === "en" ? currentPath.replace(/^\/en(?=\/|$)/, "") || "/" : `/en${currentPath === "/" ? "" : currentPath}`;

  const renderItem = ({ href: path, key, icon: Icon }: (typeof main)[number] | (typeof bottom)[number]) => {
    const href = dashPath(locale, path);
    const active = isActive(pathname, href, home);
    return (
      <li key={href}>
        <a
          href={withBasePath(href)}
          aria-current={active ? "page" : undefined}
          className={`${styles.item} ${active ? styles.active : ""}`}
        >
          <Icon size={20} aria-hidden />
          <span>{labels[key]}</span>
        </a>
      </li>
    );
  };

  return (
    <aside className={styles.sidebar}>
      <a href={withBasePath(locale === "en" ? "/en" : "/")} className={styles.logo} aria-label={t.brandHome}>
        <Image
          src={locale === "en" ? "/AGENCE/images/logo%20en%20.jpeg" : "/AGENCE/images/logo.webp"}
          alt={t.brand}
          width={48}
          height={locale === "en" ? 48 : 72}
          style={locale === "en" ? { height: "auto" } : undefined}
          priority
        />
      </a>

      <nav aria-label={t.mainNav} className={styles.nav}>
        <ul>{main.map(renderItem)}</ul>
      </nav>

      <nav aria-label={t.accountNav} className={styles.bottom}>
        <ul>
          {bottom.map(renderItem)}
          <li>
            <a href={withBasePath(switchHref)} className={styles.item} aria-label={t.switchLanguage}>
              <Languages size={20} aria-hidden />
              <span>{t.switchLanguage}</span>
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
