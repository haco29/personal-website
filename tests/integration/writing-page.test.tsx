import { render, screen } from "@testing-library/react";

import WritingPage from "../../app/writing/page";

describe("Writing page (integration)", () => {
  it("links each featured post to the post itself", () => {
    render(<WritingPage />);

    expect(screen.getByRole("link", { name: /Stop “Vibe Coding”/ })).toHaveAttribute(
      "href",
      "https://dev.to/haco29/stop-vibe-coding-what-worked-for-me-as-a-front-end-tech-lead-1ljh",
    );
    expect(screen.getByRole("link", { name: /The Red Queen Code Review Pattern/ })).toHaveAttribute(
      "href",
      "https://dev.to/haco29/the-red-queen-code-review-pattern-perpetual-evolution-in-ai-powered-development-2ego",
    );
  });
});
