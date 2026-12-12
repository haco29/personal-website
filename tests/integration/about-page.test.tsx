import { render, screen, within } from "@testing-library/react";

import AboutPage from "../../app/about/page";

describe("About page (integration)", () => {
  it("renders the About heading and a key section", () => {
    render(<AboutPage />);

    expect(screen.getByRole("heading", { level: 1, name: "About" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Skills" })).toBeVisible();
  });

  it("opens with teaching and speaking, before the engineering sections", () => {
    render(<AboutPage />);

    const sections = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(sections[0]).toBe("Teaching and speaking");

    const venues = within(screen.getByRole("list", { name: "Consulted, taught and spoke at" }));
    expect(venues.getByText(/HIT/)).toBeVisible();
  });
});
