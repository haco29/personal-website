"use client";

import { track } from "@vercel/analytics";

export function BookingLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("booking_clicked")}
      className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 bg-white px-6 text-base font-medium text-zinc-950 transition-colors hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none dark:border-white/15 dark:bg-black dark:text-zinc-50 dark:hover:bg-white/5"
    >
      Book a call
    </a>
  );
}
