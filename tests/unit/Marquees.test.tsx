import { render, screen, within } from "@testing-library/react";
import { TestimonialMarquee } from "../../app/components/TestimonialMarquee";
import { VenueMarquee } from "../../app/components/VenueMarquee";
import { WorkshopTopics } from "../../app/components/WorkshopTopics";
import { lessons } from "../../lib/lessons";

describe("VenueMarquee", () => {
  it("shows each venue's logo once to screen readers, under a heading", () => {
    render(<VenueMarquee />);

    // The looping copy is hidden, so only one list is exposed.
    expect(screen.getAllByRole("list")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "Consulted, taught and spoke at" })).toBeVisible();

    const venues = within(screen.getByRole("list", { name: "Consulted, taught and spoke at" }));
    for (const logo of [
      "Cal",
      "HIT, FUTURE center",
      "Wix",
      "Dynamic Yield",
      "Tikal",
      "TAG Video Systems",
      "Radiant Research Labs",
    ]) {
      expect(venues.getByRole("img", { name: logo })).toBeVisible();
    }
    expect(venues.getByText("Soft Skills podcast")).toBeVisible();
    // Nothing in the moving row takes focus, so focus can't land off-screen.
    expect(venues.queryByRole("link")).not.toBeInTheDocument();
  });
});

describe("TestimonialMarquee", () => {
  it("shows word-for-word quotes, with Hebrew ones marked as Hebrew", () => {
    render(<TestimonialMarquee title="From people who took it" />);

    const quotes = within(screen.getByRole("list", { name: "From people who took it" }));
    expect(
      quotes.getByText(/working effectively with AI is a skill in its own right/i),
    ).toBeVisible();
    expect(quotes.getAllByText("Daniela Yashenko")[0]).toBeVisible();
    expect(quotes.getByText("Mordehay Motti Aronsohn")).toBeVisible();
    expect(quotes.getByText(/איך לפתח נכון עם AI/)).toHaveAttribute("lang", "he");
  });

  it("can name the list without its own heading, when the section title says it", () => {
    render(<TestimonialMarquee title="From people who took it" showTitle={false} />);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.getByRole("list", { name: "From people who took it" })).toBeVisible();
  });
});

describe("WorkshopTopics", () => {
  it("lists every lesson and the other topics by title, without linking to the decks", () => {
    render(<WorkshopTopics />);

    const titles = within(screen.getByRole("list"))
      .getAllByRole("heading")
      .map((h) => h.textContent);
    expect(titles).toEqual([
      ...lessons.map((lesson) => lesson.title),
      "Never vibe-code auth",
      "Give your site an MCP server",
      "Give your app a memory",
    ]);
    expect(screen.queryByText(lessons[0].summary)).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
