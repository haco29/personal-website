"use client";

import { UserButton, useAuth } from "@clerk/nextjs";

// Checked in the browser, so the site's pages stay static. Signed-out visitors see nothing.
export function NavUser() {
  const { isSignedIn } = useAuth();

  return isSignedIn ? (
    <div className="flex items-center sm:ml-2">
      <UserButton />
    </div>
  ) : null;
}
