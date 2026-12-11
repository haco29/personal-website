import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Lessons",
  robots: { index: false, follow: false },
};

export default function LessonsLayout({ children }: { children: ReactNode }) {
  return children;
}
