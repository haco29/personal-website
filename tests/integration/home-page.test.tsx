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

  it("shows services, who Harel worked with, about and contact, in that order", () => {
    render(<HomePage />);

    const sections = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(sections).toEqual([
      "How I can help",
      "Who I've worked with",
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
    expect(screen.queryByText(/pric/i)).not.toBeInTheDocument();
    expect(services.getByRole("link", { name: "More about the workshop" })).toHaveAttribute(
      "href",
      "/workshop",
    );
  });

  it("shows the logos but leaves the workshop topics and quotes to the workshop page", () => {
    render(<HomePage />);

    expect(screen.getByRole("list", { name: "Consulted, taught and spoke at" })).toBeVisible();
    expect(screen.queryByText("AIDD Infra Gate")).not.toBeInTheDocument();
    expect(screen.queryByText(/hands-on guidance/)).not.toBeInTheDocument();
  });

  it("introduces Harel's day job and links to the full story", () => {
    render(<HomePage />);

    expect(screen.getByText(/By day I'm Staff Engineer & AI Lead at Verbit/)).toBeVisible();
    expect(screen.getByRole("link", { name: "More about me" })).toHaveAttribute("href", "/about");
    expect(screen.getByRole("link", { name: /DEV\.to/ })).toHaveAttribute(
      "href",
      "https://dev.to/haco29/series/34035",
    );
    expect(screen.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
      "href",
      "https://github.com/haco29",
    );
  });
});
