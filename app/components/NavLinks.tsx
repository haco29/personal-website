"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@clerk/nextjs";

const linkClass =
  "rounded-full px-2 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none sm:px-3 dark:text-zinc-300 dark:hover:text-zinc-50";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/workshop", label: "Workshop" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
] as const;

/** Pages that take ad traffic show only the logo, so the page's own CTA is the only way on. */
export function isLandingPage(pathname: string | null) {
  return pathname === "/workshop";
}

// A client component so pages stay static: sign-in and the path are read in the browser.
export function NavLinks() {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();

  if (isLandingPage(pathname)) return null;

  return (
    <nav className="order-last -mx-2 flex w-full flex-wrap items-center gap-0.5 sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:flex-nowrap sm:gap-1">
      {navItems.map((item) => (
        <Link key={item.href} href={item.href} className={linkClass}>
          {item.label}
        </Link>
      ))}
      {isSignedIn ? (
        <Link href="/lessons" className={linkClass}>
          Lessons
        </Link>
      ) : null}
      <Link
        href="/contact"
        className="ml-auto rounded-full bg-zinc-950 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none sm:ml-2 sm:px-4 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
      >
        Contact
      </Link>
    </nav>
  );
}
