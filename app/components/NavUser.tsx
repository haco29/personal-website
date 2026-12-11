"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import { usePathname } from "next/navigation";

import { isLandingPage } from "./NavLinks";

// Checked in the browser, so the site's pages stay static. Signed-out visitors and
// landing pages see nothing.
export function NavUser() {
  const { isSignedIn } = useAuth();
  const pathname = usePathname();

  return isSignedIn && !isLandingPage(pathname) ? (
    <div className="flex items-center sm:ml-2">
      <UserButton />
    </div>
  ) : null;
}
