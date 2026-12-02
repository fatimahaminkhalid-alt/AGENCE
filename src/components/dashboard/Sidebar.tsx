"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Bell, Bookmark, FileText, HelpCircle, Inbox, Languages, MessageSquare, SlidersHorizontal,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { dashPath, getDashText } from "@/lib/dashboard-i18n";
import styles from "./Sidebar.module.css";

/* The labels come from dashboard-i18n.ts (key), in the page's language */
const main = [
  { href: "/dashboard/client", key: "requests", icon: FileText },
  { href: "/dashboard/client/offers", key: "offers", icon: Inbox },
  { href: "/dashboard/client/saved", key: "saved", icon: Bookmark },
  { href: "/dashboard/client/messages", key: "messages", icon: MessageSquare },
  { href: "/dashboard/client/notifications", key: "notifications", icon: Bell },
] as const;

const bottom = [
  { href: "/dashboard/client/settings", key: "settings", icon: SlidersHorizontal },
  { href: "/dashboard/client/support", key: "support", icon: HelpCircle },
] as const;

// GitHub Pages is static-only; use full-page links instead of requesting unavailable RSC payloads.
const withBasePath = (href: string) => `/AGENCE${href}`;

/** Is the link active? "طلباتي" also stays active inside the request pages (create and details) */
function isActive(pathname: string, href: string, home: string) {
  const path = pathname.replace(/\/$/, "") || "/"; // trailingSlash in next.config adds "/" at the end
  if (href === home) return path === home || path.startsWith(`${home}/requests`);
  return path === href || path.startsWith(`${href}/`);
}

export default function Sidebar({ locale = "ar" }: { locale?: Locale }) {
  const pathname = usePathname();
  const t = getDashText(locale);
  const home = dashPath(locale, "/dashboard/client");
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const switchHref = locale === "en"
    ? currentPath.replace(/^\/en(?=\/|$)/, "") || "/"
    : `/en${currentPath === "/" ? "" : currentPath}`;

  const renderItem = ({ href: path, key, icon: Icon }: (typeof main)[number] | (typeof bottom)[number]) => {
    const href = dashPath(locale, path);
    const label = t.sidebar[key];
    const active = isActive(pathname, href, home);
    return (
      <li key={href}>
        <a
          href={withBasePath(href)}
          aria-current={active ? "page" : undefined}
          className={`${styles.item} ${active ? styles.active : ""}`}
        >
          <Icon size={20} aria-hidden />
          <span>{label}</span>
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