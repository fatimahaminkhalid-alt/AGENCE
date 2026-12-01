import type { ReactNode } from "react";
import styles from "./PageHeader.module.css";

type Props = {
  title: string;
  subtitle?: ReactNode;
  action?: ReactNode;
};

export default function PageHeader({ action }: Props) {
  if (!action) return null;

  return (
    <div className={styles.header}>
      <div className={styles.action}>{action}</div>
    </div>
  );
}
