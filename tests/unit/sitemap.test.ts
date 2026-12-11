import sitemap from "../../app/sitemap";

describe("sitemap", () => {
  it("lists the public pages, including the services pages", () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toEqual(
      expect.arrayContaining([
        "https://harelcoman.dev/",
        "https://harelcoman.dev/workshop",
        "https://harelcoman.dev/contact",
        "https://harelcoman.dev/about",
      ]),
    );
    expect(urls.some((url) => url.includes("/lessons"))).toBe(false);
  });
});
