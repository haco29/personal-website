import { render, screen, within } from "@testing-library/react";
import { Proof } from "../../app/components/Proof";
import { WorkshopTopics } from "../../app/components/WorkshopTopics";
import { lessons } from "../../lib/lessons";

describe("Proof", () => {
  it("shows LinkedIn quotes, where Harel taught and spoke, and his writing and code", () => {
    render(<Proof />);

    const quotes = within(screen.getByRole("list", { name: "What people wrote on LinkedIn" }));
    expect(
      quotes.getByText(/working effectively with AI is a skill in its own right/i),
    ).toBeVisible();
    expect(quotes.getAllByText("Daniela Yashenko")[0]).toBeVisible();
    expect(quotes.getByText("Mordehay Motti Aronsohn")).toBeVisible();
    expect(quotes.getByText(/איך לפתח נכון עם AI/)).toHaveAttribute("lang", "he");

    const venues = within(screen.getByRole("list", { name: "Taught and spoke at" }));
    for (const venue of [
      "HIT",
      "Wix",
      "Tikal",
      "TAG Video Systems",
      "Radiant Research Labs",
      "Soft Skills podcast",
    ]) {
      expect(venues.getByText(new RegExp(venue))).toBeVisible();
    }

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
  it("lists every lesson's title and summary without linking to the decks", () => {
    render(<WorkshopTopics />);

    for (const lesson of lessons) {
      expect(screen.getByText(lesson.title)).toBeVisible();
      expect(screen.getByText(lesson.summary)).toBeVisible();
    }
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
