import Link from "next/link";

import { Logo } from "./Logo";
import { Container } from "./Container";
import { NavUser } from "./NavUser";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/life", label: "Life" },
  { href: "/writing", label: "Writing" },
  { href: "/lessons", label: "Lessons" },
] as const;

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50 dark:border-white/10 dark:bg-black/60 supports-[backdrop-filter]:dark:bg-black/40">
      <Container>
        {/* Phones: logo and avatar on top, links on their own row. Larger screens: one row. */}
        <div className="flex flex-wrap items-center justify-between gap-y-1 py-3 sm:h-16 sm:flex-nowrap sm:py-0">
          <Link
            href="/"
            className="rounded-md focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none"
          >
            <Logo />
          </Link>
          <nav className="order-last -mx-2 flex w-full items-center gap-0.5 sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-2 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none sm:px-3 dark:text-zinc-300 dark:hover:text-zinc-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <NavUser />
        </div>
      </Container>
    </header>
  );
}
