import { auth } from "@clerk/nextjs/server";

import { contentTypeFor, fetchDeckFile, resolveDeckPath } from "../../../../lib/lessons";

function notFound() {
  return new Response("Not found", { status: 404 });
}

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  // proxy.ts already guards /lessons; this check keeps the route safe on its own.
  const { userId } = await auth();
  if (!userId) {
    return notFound();
  }

  const path = resolveDeckPath((await params).path);
  if (!path) {
    return notFound();
  }

  const body = await fetchDeckFile(path);
  if (!body) {
    return notFound();
  }

  return new Response(body, {
    headers: {
      "Content-Type": contentTypeFor(path),
      // Private: browsers may cache it, shared caches and the CDN must not.
      "Cache-Control": "private, max-age=300",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
