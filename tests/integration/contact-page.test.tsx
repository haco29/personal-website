import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

const { trackMock } = vi.hoisted(() => ({ trackMock: vi.fn() }));
vi.mock("@vercel/analytics", () => ({ track: trackMock }));

import ContactPage from "../../app/contact/page";
import { BookingLink } from "../../app/components/BookingLink";

describe("Contact page (integration)", () => {
  it("offers the form and the email address", () => {
    render(<ContactPage />);

    expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
    expect(screen.getByRole("button", { name: "Send" })).toBeVisible();
    expect(screen.getByRole("link", { name: "haco29@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:haco29@gmail.com",
    );
  });

  it("hides the booking link until a booking page is set", () => {
    render(<ContactPage />);

    expect(screen.queryByRole("link", { name: /book a call/i })).not.toBeInTheDocument();
  });
});

describe("BookingLink", () => {
  it("records a booking click", async () => {
    render(<BookingLink href="https://calendar.app.google/example" />);

    const link = screen.getByRole("link", { name: /book a call/i });
    expect(link).toHaveAttribute("href", "https://calendar.app.google/example");

    link.addEventListener("click", (event) => event.preventDefault());
    await userEvent.click(link);

    expect(trackMock).toHaveBeenCalledWith("booking_clicked");
  });
});
