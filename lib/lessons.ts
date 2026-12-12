// The workshop decks live in a private repo. They are served only to signed-in
// students, through app/lessons/decks/[...path]/route.ts.

export type Lesson = {
  number: number;
  title: string;
  summary: string;
  file: string;
};

export const lessons: readonly Lesson[] = [
  {
    number: 1,
    title: "AIDD Infra Gate",
    summary: "Git, Next.js, Vercel and AI agents, and why they matter",
    file: "aidd-infra-gate.html",
  },
  {
    number: 2,
    title: "The AI Driven Development Process",
    summary: "Building systems that evolve, not just code that works",
    file: "vibe-vs-aidd.html",
  },
  {
    number: 3,
    title: "Red Queen Code Review Pattern",
    summary: "Self-improving code reviews in AI-powered development",
    file: "red-queen-code-review.html",
  },
  {
    number: 4,
    title: "The Agentic SDLC",
    summary: "Model, harness and agent, skills, and the whole SDLC loop on a practice repo",
    file: "agentic-sdlc.html",
  },
  {
    number: 5,
    title: "Never Vibe-Code Auth",
    summary: "Use a proven auth provider like Clerk instead of letting AI improvise it",
    file: "gated-lessons-auth.html",
  },
  {
    number: 6,
    title: "Give Your Site an MCP Server",
    summary: "The Model Context Protocol from zero, then an MCP server on your own Next.js site",
    file: "mcp-server.html",
  },
];

const contentTypes: Record<string, string> = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  json: "application/json",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  ico: "image/x-icon",
  woff2: "font/woff2",
};

const SAFE_SEGMENT = /^[A-Za-z0-9_-][A-Za-z0-9._-]*$/;

function extensionOf(path: string) {
  return path.slice(path.lastIndexOf(".") + 1).toLowerCase();
}

/**
 * Maps the URL segments under /lessons/decks/ to a file in the slides repo's
 * presentations folder. Only the lesson decks and their shared assets are
 * allowed; anything else returns null.
 */
export function resolveDeckPath(segments: readonly string[]): string | null {
  if (segments.length === 0 || !segments.every((s) => SAFE_SEGMENT.test(s))) {
    return null;
  }

  const path = segments.join("/");
  if (segments.length === 1) {
    return lessons.some((lesson) => lesson.file === path) ? path : null;
  }

  return segments[0] === "assets" && extensionOf(path) in contentTypes ? path : null;
}

export function contentTypeFor(path: string) {
  return contentTypes[extensionOf(path)] ?? "application/octet-stream";
}

/** Reads one file from the private slides repo, or returns null if it can't. */
export async function fetchDeckFile(path: string): Promise<ArrayBuffer | null> {
  const token = process.env.LESSONS_GITHUB_TOKEN;
  if (!token) {
    console.error("LESSONS_GITHUB_TOKEN is not set");
    return null;
  }

  const repo = process.env.LESSONS_REPO ?? "haco29/ai-driven";
  const ref = process.env.LESSONS_REF ?? "main";
  const url = `https://api.github.com/repos/${repo}/contents/presentations/${path}?ref=${encodeURIComponent(ref)}`;

  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github.raw+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
    },
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    if (response.status !== 404) {
      console.error(`Slides repo returned ${response.status} for ${path}`);
    }
    return null;
  }

  return response.arrayBuffer();
}
