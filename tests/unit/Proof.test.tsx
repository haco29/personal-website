import { render, screen, within } from "@testing-library/react";
import { vi } from "vitest";

const { content } = vi.hoisted(() => ({ content: { quotes: null as unknown[] | null } }));
vi.mock("../../content/testimonials", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../content/testimonials")>();
  return {
    get testimonials() {
      return content.quotes ?? actual.testimonials;
    },
  };
});

import { Proof } from "../../app/components/Proof";
import { WorkshopTopics } from "../../app/components/WorkshopTopics";
import { lessons } from "../../lib/lessons";

describe("Proof", () => {
  it("shows student quotes, where Harel taught and spoke, and his writing and code", () => {
    render(<Proof />);

    expect(
      screen.getByText(/working effectively with AI is a skill in its own right/i),
    ).toBeVisible();
    expect(screen.getByText(/Daniela Yashenko/)).toBeVisible();
    expect(screen.getByText(/Mordehay Motti Aronsohn/)).toBeVisible();

    const venues = within(screen.getByRole("list", { name: "Taught and spoke at" }));
    for (const venue of ["HIT", "Wix", "TAG Video Systems", "Soft Skills podcast"]) {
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

  it("shows no quotes block when there are no quotes", () => {
    content.quotes = [];
    render(<Proof />);
    content.quotes = null;

    expect(screen.queryByRole("figure")).not.toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Taught and spoke at" })).toBeVisible();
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
