"use client";

import { track } from "@vercel/analytics";

import { secondaryButton } from "./styles";

export function BookingLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("booking_clicked")}
      className={secondaryButton}
    >
      Book a call
    </a>
  );
}
