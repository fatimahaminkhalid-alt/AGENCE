import type { Metadata } from "next";
import type { ReactNode } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import styles from "@/app/dashboard/client/layout.module.css";

// The dashboard pages already end their titles with the site name ("… | ايجنس"),
// so "%s" keeps the title as it is instead of adding the name a second time
export const metadata: Metadata = { title: { template: "%s", default: "Dashboard | AGENCE" } };

/** The English beneficiary dashboard frame: the same as the Arabic one, with the sidebar in English (left to right comes from app/en/layout.tsx) */
export default function EnglishClientDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <Sidebar locale="en" />
      <div className={styles.content}>{children}</div>
    </div>
  );
}