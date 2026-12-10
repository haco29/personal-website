import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("@clerk/nextjs", () => ({
  UserButton: () => <button type="button">Account</button>,
}));

import LessonsPage from "../../app/lessons/page";

describe("Lessons page (integration)", () => {
  it("links each lesson to its deck", () => {
    render(<LessonsPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Lessons" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /AIDD Infra Gate/ })).toHaveAttribute(
      "href",
      "/lessons/decks/aidd-infra-gate.html",
    );
    expect(screen.getByRole("link", { name: /The Agentic SDLC/ })).toHaveAttribute(
      "href",
      "/lessons/decks/agentic-sdlc.html",
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });
});
