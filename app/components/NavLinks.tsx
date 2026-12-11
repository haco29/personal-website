import Link from "next/link";

const linkClass =
  "rounded-full px-2 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none sm:px-3 dark:text-zinc-300 dark:hover:text-zinc-50";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/workshop", label: "Workshop" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  // Signed-out students land on sign-in, which is how they get in.
  { href: "/lessons", label: "Lessons" },
] as const;

export function NavLinks() {
  return (
    // Phones: a row of its own under the logo, scrolling sideways if it doesn't fit.
    <nav className="order-last -mx-2 flex w-[calc(100%+1rem)] items-center gap-0.5 overflow-x-auto whitespace-nowrap sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:gap-1 sm:overflow-visible">
      {navItems.map((item) => (
        <Link key={item.href} href={item.href} className={linkClass}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function ContactLink() {
  return (
    <Link
      href="/contact"
      className="rounded-full bg-zinc-950 px-3 py-1.5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none sm:px-4 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
    >
      Contact
    </Link>
  );
}
