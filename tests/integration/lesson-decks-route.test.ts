import { vi } from "vitest";

const { authMock } = vi.hoisted(() => ({ authMock: vi.fn() }));
vi.mock("@clerk/nextjs/server", () => ({ auth: authMock }));

import { GET } from "../../app/lessons/decks/[...path]/route";

function request(path: string[]) {
  return GET(new Request(`http://localhost/lessons/decks/${path.join("/")}`), {
    params: Promise.resolve({ path }),
  });
}

describe("lesson decks route (integration)", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubEnv("LESSONS_GITHUB_TOKEN", "test-token");
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockResolvedValue(new Response("<html>deck</html>", { status: 200 }));
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("serves a lesson deck to a signed-in student without letting shared caches keep it", async () => {
    authMock.mockResolvedValue({ userId: "user_1" });

    const response = await request(["agentic-sdlc.html"]);

    expect(response.status).toBe(200);
    expect(await response.text()).toBe("<html>deck</html>");
    expect(response.headers.get("Content-Type")).toBe("text/html; charset=utf-8");
    expect(response.headers.get("Cache-Control")).toBe("private, max-age=300");
    expect(response.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.github.com/repos/haco29/ai-driven/contents/presentations/agentic-sdlc.html?ref=main",
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: "Bearer test-token" }),
      }),
    );
  });

  it("returns 404 and reads nothing when nobody is signed in", async () => {
    authMock.mockResolvedValue({ userId: null });

    const response = await request(["agentic-sdlc.html"]);

    expect(response.status).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 404 for files that are not lesson decks or assets", async () => {
    authMock.mockResolvedValue({ userId: "user_1" });

    const response = await request(["skills-workshop.html"]);

    expect(response.status).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
