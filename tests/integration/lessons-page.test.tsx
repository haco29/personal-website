import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("@clerk/nextjs/server", () => ({
  auth: { protect: vi.fn().mockResolvedValue({ userId: "user_1" }) },
}));

import LessonsPage from "../../app/lessons/page";

describe("Lessons page (integration)", () => {
  it("links each lesson to its deck", async () => {
    render(await LessonsPage());

    expect(screen.getByRole("heading", { level: 1, name: "Lessons" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /AIDD Infra Gate/ })).toHaveAttribute(
      "href",
      "/lessons/decks/aidd-infra-gate.html",
    );
    expect(screen.getByRole("link", { name: /The Agentic SDLC/ })).toHaveAttribute(
      "href",
      "/lessons/decks/agentic-sdlc.html",
    );
    expect(screen.getByRole("link", { name: /Give Your Site an MCP Server/ })).toHaveAttribute(
      "href",
      "/lessons/decks/mcp-server.html",
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(6);
  });
});
