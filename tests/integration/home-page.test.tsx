import { render, screen, within } from "@testing-library/react";

import HomePage from "../../app/page";

describe("Home page (integration)", () => {
  it("leads with the offer and sends visitors to contact or the workshop", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "I help engineering teams build software with AI agents, and do it well.",
      }),
    ).toBeVisible();
    expect(
      screen.getByText(
        "Staff Engineer & AI Lead at Verbit · AI-for-Developers Lecturer & Consultant",
      ),
    ).toBeVisible();
    const contactLinks = screen.getAllByRole("link", { name: "Get in touch" });
    expect(contactLinks.length).toBeGreaterThan(0);
    for (const link of contactLinks) expect(link).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: "See the workshop" })).toHaveAttribute(
      "href",
      "/workshop",
    );
  });

  it("shows services, workshop topics, proof, about and contact, in that order", () => {
    render(<HomePage />);

    const sections = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(sections).toEqual([
      "How I can help",
      "What the workshop covers",
      "Taught and trusted",
      "About me",
      "Let's talk about your team",
    ]);
    expect(screen.queryByText("What I optimize for")).not.toBeInTheDocument();
    expect(screen.queryByText("Coming soon")).not.toBeInTheDocument();
  });

  it("lists the four services without prices", () => {
    render(<HomePage />);

    const services = within(screen.getByRole("list", { name: "Services" }));
    for (const name of [
      "Team workshops",
      "Talks and lectures",
      "AI adoption consulting",
      "Frontend architecture",
    ]) {
      expect(services.getByRole("heading", { name })).toBeVisible();
    }
    expect(screen.getByText(/work it out on a call/i)).toBeVisible();
  });

  it("introduces Harel's day job and links to the full story", () => {
    render(<HomePage />);

    expect(screen.getByText(/By day I'm Staff Engineer & AI Lead at Verbit/)).toBeVisible();
    expect(screen.getByRole("link", { name: "More about me" })).toHaveAttribute("href", "/about");
  });
});
