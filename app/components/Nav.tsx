import Link from "next/link";

import { Logo } from "./Logo";
import { Container } from "./Container";
import { ContactLink, NavLinks } from "./NavLinks";
import { NavUser } from "./NavUser";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50 dark:border-white/10 dark:bg-black/60 supports-[backdrop-filter]:dark:bg-black/40">
      <Container>
        {/* Phones: logo, Contact and avatar on top, links on their own row. Larger screens: one row. */}
        <div className="flex flex-wrap items-center justify-between gap-y-1 py-3 sm:h-16 sm:flex-nowrap sm:py-0">
          <Link
            href="/"
            className="rounded-md focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none"
          >
            <Logo />
          </Link>
          <NavLinks />
          <div className="flex items-center gap-2 sm:ml-2">
            <ContactLink />
            <NavUser />
          </div>
        </div>
      </Container>
    </header>
  );
}
