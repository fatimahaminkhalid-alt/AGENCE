import type { ReactNode } from "react";
import ProviderSidebar from "@/components/dashboard/ProviderSidebar";
import styles from "@/app/dashboard/provider/layout.module.css";

/** The English service provider dashboard frame: the same as the Arabic one, with the sidebar in English (left to right comes from app/en/layout.tsx) */
export default function EnglishProviderDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <ProviderSidebar locale="en" />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
