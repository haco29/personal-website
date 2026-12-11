"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";

// Students only: signed-out visitors would just meet a sign-in wall.
export function LessonsLink({ className }: { className: string }) {
  const { isSignedIn } = useAuth();

  return isSignedIn ? (
    <Link href="/lessons" className={className}>
      Lessons
    </Link>
  ) : null;
}
