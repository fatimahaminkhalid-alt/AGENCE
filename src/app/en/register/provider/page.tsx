import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Create a provider account" };

export default function EnglishProviderRegistrationPage() {
  return (
    <AuthShell locale="en">
      <RegisterForm accountType="provider" locale="en" />
    </AuthShell>
  );
}
