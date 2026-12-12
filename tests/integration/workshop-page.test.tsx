import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("@vercel/analytics", () => ({ track: vi.fn() }));

import WorkshopPage from "../../app/workshop/page";
import { lessons } from "../../lib/lessons";

describe("Workshop page (integration)", () => {
  it("presents one offer with its topics, quotes and the contact form", () => {
    render(<WorkshopPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /AI-Driven Development workshop/i }),
    ).toBeVisible();
    expect(screen.getByText(/tailored to your team/i)).toBeVisible();
    expect(screen.getByText(lessons[0].title)).toBeVisible();
    expect(screen.getByRole("list", { name: "From people who took it" })).toBeVisible();
    // The logos are on the home page only.
    expect(
      screen.queryByRole("list", { name: "Consulted, taught and spoke at" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send" })).toBeVisible();
    expect(screen.getByRole("link", { name: /talk to me/i })).toHaveAttribute("href", "#contact");
  });

  it("shows no prices and no links to the gated decks", () => {
    const { container } = render(<WorkshopPage />);

    expect(container).not.toHaveTextContent(/[₪$€]\s?\d|pric/i);
    for (const link of screen.getAllByRole("link")) {
      expect(link.getAttribute("href")).not.toMatch(/^\/lessons/);
    }
  });
});
