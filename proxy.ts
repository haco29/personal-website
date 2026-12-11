import { clerkMiddleware } from "@clerk/nextjs/server";

// Clerk needs the proxy to read the session. Each lessons page and route checks
// sign-in itself, so nothing here depends on matching paths.
export default clerkMiddleware({ signInUrl: "/lessons/sign-in", signUpUrl: "/lessons/sign-up" });

// Only the lessons section uses Clerk; the rest of the site stays public and untouched.
export const config = {
  matcher: ["/lessons", "/lessons/:path*"],
};
