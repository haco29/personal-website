import { contentTypeFor, resolveDeckPath } from "../../lib/lessons";

describe("resolveDeckPath", () => {
  it("allows the lesson decks and their shared assets", () => {
    expect(resolveDeckPath(["agentic-sdlc.html"])).toBe("agentic-sdlc.html");
    expect(resolveDeckPath(["assets", "css", "assets.css"])).toBe("assets/css/assets.css");
    expect(resolveDeckPath(["assets", "images", "git", "flow.jpg"])).toBe(
      "assets/images/git/flow.jpg",
    );
  });

  it("refuses decks that are not lessons and files outside assets", () => {
    expect(resolveDeckPath(["skills-workshop.html"])).toBeNull();
    expect(resolveDeckPath(["index.html"])).toBeNull();
    expect(resolveDeckPath(["blog", "post.html"])).toBeNull();
    expect(resolveDeckPath(["assets", "notes.md"])).toBeNull();
    expect(resolveDeckPath([])).toBeNull();
  });

  it("refuses path traversal", () => {
    expect(resolveDeckPath(["assets", "..", "..", "README.md"])).toBeNull();
    expect(resolveDeckPath(["assets", "%2e%2e", "x.css"])).toBeNull();
    expect(resolveDeckPath(["..", "agentic-sdlc.html"])).toBeNull();
  });
});

describe("contentTypeFor", () => {
  it("serves each file type with its own content type", () => {
    expect(contentTypeFor("agentic-sdlc.html")).toBe("text/html; charset=utf-8");
    expect(contentTypeFor("assets/js/assets.js")).toBe("text/javascript; charset=utf-8");
    expect(contentTypeFor("assets/images/a.JPG")).toBe("image/jpeg");
  });
});
