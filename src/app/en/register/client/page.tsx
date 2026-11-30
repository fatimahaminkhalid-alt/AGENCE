import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Create a client account" };

export default function EnglishClientRegistrationPage() {
  return (
    <AuthShell locale="en">
      <RegisterForm accountType="client" locale="en" />
    </AuthShell>
  );
}
