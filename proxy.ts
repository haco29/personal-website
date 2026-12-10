import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicLessonsRoute = createRouteMatcher(["/lessons/sign-in(.*)", "/lessons/sign-up(.*)"]);

export default clerkMiddleware(
  async (auth, request) => {
    if (!isPublicLessonsRoute(request)) {
      await auth.protect();
    }
  },
  { signInUrl: "/lessons/sign-in", signUpUrl: "/lessons/sign-up" },
);

// Only the lessons section uses Clerk; the rest of the site stays public and untouched.
export const config = {
  matcher: ["/lessons", "/lessons/:path*"],
};
