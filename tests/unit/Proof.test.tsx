import { render, screen, within } from "@testing-library/react";
import { Proof } from "../../app/components/Proof";
import { WorkshopTopics } from "../../app/components/WorkshopTopics";
import { lessons } from "../../lib/lessons";

describe("Proof", () => {
  it("shows where Harel consulted, taught and spoke, quotes, and his writing and code", () => {
    render(<Proof />);

    // Each scrolling row has one list for screen readers; its looping copy is hidden.
    expect(screen.getAllByRole("list")).toHaveLength(2);

    const venues = within(screen.getByRole("list", { name: "Consulted, taught and spoke at" }));
    for (const logo of [
      "Cal",
      "HIT, FUTURE center",
      "Wix",
      "Tikal",
      "TAG Video Systems",
      "Radiant Research Labs",
    ]) {
      expect(venues.getByRole("img", { name: logo })).toBeVisible();
    }
    expect(venues.getByText("Soft Skills podcast")).toBeVisible();

    const quotes = within(screen.getByRole("list", { name: "In their words" }));
    expect(
      quotes.getByText(/working effectively with AI is a skill in its own right/i),
    ).toBeVisible();
    expect(quotes.getAllByText("Daniela Yashenko")[0]).toBeVisible();
    expect(quotes.getByText("Mordehay Motti Aronsohn")).toBeVisible();
    expect(quotes.getByText(/איך לפתח נכון עם AI/)).toHaveAttribute("lang", "he");

    expect(screen.getByText(/I write about this on/)).toHaveTextContent(
      "I write about this on DEV.to and share code on GitHub.",
    );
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
