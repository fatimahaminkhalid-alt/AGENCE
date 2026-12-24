import type { Metadata } from "next";
import ProviderSidebar from "@/components/dashboard/ProviderSidebar";
import styles from "./layout.module.css";

// The dashboard pages already end their titles with the site name ("… | ايجنس"),
// so "%s" keeps the title as it is instead of adding the name a second time
export const metadata: Metadata = { title: { template: "%s", default: "لوحة التحكم | ايجنس" } };

export default function ProviderDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <ProviderSidebar />
      <div className={styles.content}>{children}</div>
    </div>
  );
}