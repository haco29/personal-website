import { clerkMiddleware } from "@clerk/nextjs/server";

// Clerk needs the proxy to read the session. The lessons page and the deck route
// check sign-in themselves, so nothing here depends on matching paths.
export default clerkMiddleware({ signInUrl: "/lessons/sign-in", signUpUrl: "/lessons/sign-up" });

export const config = {
  matcher: [
    // Clerk's default: skip Next.js internals and static files.
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    // The decks are .html/.css/.jpg files that the default skips, but they need the session.
    "/lessons/:path*",
  ],
};
