import Link from "next/link";
import { Bell } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { dashPath, getDashText } from "@/lib/dashboard-i18n";
import styles from "./Topbar.module.css";

/**
 * The top bar of every dashboard page: the page name on the right, and the user's avatar + notifications bell on the left.
 * role: "client" (beneficiary, the default) or "provider" (service provider). It sets the user and the bell link.
 * Later the user's name and the unread count come from the login session.
 */
const USERS = {
  client: { hasUnread: true, notifications: "/dashboard/client/notifications" },
  provider: { hasUnread: true, notifications: "/dashboard/provider/notifications" },
};

type Props = { title: string; role?: keyof typeof USERS; locale?: Locale };

export default function Topbar({ title, role = "client", locale = "ar" }: Props) {
  const t = getDashText(locale);
  const user = { ...USERS[role], name: t.user[role] };

  return (
    <header className={styles.topbar}>
      <p className={styles.title}>{title}</p>
      <div className={styles.user}>
        <Link href={dashPath(locale, user.notifications)} className={styles.bell} aria-label={t.notificationsLabel}>
          <Bell size={20} aria-hidden />
          {user.hasUnread && <span className={styles.dot} aria-hidden />}
        </Link>
        <span className={styles.avatar} aria-label={t.accountOf(user.name)}>
          {user.name.charAt(0)}
        </span>
      </div>
    </header>
  );
}
