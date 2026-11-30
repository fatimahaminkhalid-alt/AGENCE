import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = { title: "Reset password" };

export default function EnglishForgotPasswordPage() {
  return (
    <AuthShell locale="en">
      <ForgotPasswordForm locale="en" />
    </AuthShell>
  );
}
