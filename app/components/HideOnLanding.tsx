"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Ad landing pages show only the logo, so the page's own CTA is the only way on. */
const LANDING_PAGES = new Set(["/workshop"]);

// Reads the path in the browser so pages stay static; the children still render on the server.
export function HideOnLanding({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return LANDING_PAGES.has(pathname) ? null : children;
}
