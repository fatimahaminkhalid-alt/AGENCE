import type { Metadata } from "next";
import type { ReactNode } from "react";
import ProviderSidebar from "@/components/dashboard/ProviderSidebar";
import styles from "@/app/dashboard/provider/layout.module.css";

// The dashboard pages already end their titles with the site name ("… | ايجنس"),
// so "%s" keeps the title as it is instead of adding the name a second time
export const metadata: Metadata = { title: { template: "%s", default: "Dashboard | AGENCE" } };

/** The English service provider dashboard frame: the same as the Arabic one, with the sidebar in English (left to right comes from app/en/layout.tsx) */
export default function EnglishProviderDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <ProviderSidebar locale="en" />
      <div className={styles.content}>{children}</div>
    </div>
  );
}