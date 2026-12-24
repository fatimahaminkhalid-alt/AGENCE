import type { Metadata } from "next";
import Sidebar from "@/components/dashboard/Sidebar";
import styles from "./layout.module.css";

// The dashboard pages already end their titles with the site name ("… | ايجنس"),
// so "%s" keeps the title as it is instead of adding the name a second time
export const metadata: Metadata = { title: { template: "%s", default: "لوحة التحكم | ايجنس" } };

export default function ClientDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <div className={styles.content}>{children}</div>
    </div>
  );
}