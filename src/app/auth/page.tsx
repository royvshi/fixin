import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFlow } from "@/components/checkout/AuthFlow";

export const metadata: Metadata = { title: "Log in or sign up" };

export default function AuthPage() {
  return (
    <Suspense>
      <AuthFlow />
    </Suspense>
  );
}
