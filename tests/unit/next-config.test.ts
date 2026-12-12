import nextConfig from "../../next.config";

describe("next.config redirects", () => {
  it("sends a deck's home button to the lessons list", async () => {
    const redirects = await nextConfig.redirects!();

    expect(redirects).toContainEqual({
      source: "/lessons/decks",
      destination: "/lessons",
      permanent: false,
    });
  });
});
