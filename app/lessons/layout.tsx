import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";

export const metadata: Metadata = {
  title: "Lessons",
  robots: { index: false, follow: false },
};

export default function LessonsLayout({ children }: { children: ReactNode }) {
  return (
    <ClerkProvider
      signInUrl="/lessons/sign-in"
      signUpUrl="/lessons/sign-up"
      signInFallbackRedirectUrl="/lessons"
      signUpFallbackRedirectUrl="/lessons"
    >
      {children}
    </ClerkProvider>
  );
}
