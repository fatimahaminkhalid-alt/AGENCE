import type { ReactNode } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import styles from "@/app/dashboard/client/layout.module.css";

/** The English beneficiary dashboard frame: the same as the Arabic one, with the sidebar in English (left to right comes from app/en/layout.tsx) */
export default function EnglishClientDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <Sidebar locale="en" />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
