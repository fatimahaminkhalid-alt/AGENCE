import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { AccountTypeChoice } from "@/components/auth/AccountTypeChoice";

export const metadata: Metadata = { title: "Create an account" };

export default function EnglishRegisterPage() {
  return (
    <AuthShell locale="en" wide>
      <AccountTypeChoice locale="en" />
    </AuthShell>
  );
}
