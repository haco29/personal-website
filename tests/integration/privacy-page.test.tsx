import { render, screen } from "@testing-library/react";

import PrivacyPage from "../../app/privacy/page";

describe("Privacy page (integration)", () => {
  it("says what sign-in and the contact form keep, and how to delete data", () => {
    render(<PrivacyPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Privacy" })).toBeVisible();
    expect(screen.getByText(/Clerk keeps your name and email address/)).toBeVisible();
    expect(screen.getByText(/contact form/)).toHaveTextContent(/sent to my email through Resend/);
    expect(screen.getByRole("link", { name: "haco29@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:haco29@gmail.com",
    );
  });
});
