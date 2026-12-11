import { render, screen, within } from "@testing-library/react";
import { vi } from "vitest";

const { authState } = vi.hoisted(() => ({ authState: { isSignedIn: false } }));
vi.mock("@clerk/nextjs", () => ({
  useAuth: () => authState,
  UserButton: () => <button type="button">Open user menu</button>,
}));

import { Nav } from "../../app/components/Nav";

describe("Nav", () => {
  it("exposes primary navigation links by their accessible names", () => {
    render(<Nav />);

    const navigation = screen.getByRole("navigation");
    const nav = within(navigation);

    expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(nav.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
    expect(nav.getByRole("link", { name: "Life" })).toHaveAttribute("href", "/life");
    expect(nav.getByRole("link", { name: "Writing" })).toHaveAttribute("href", "/writing");
    expect(nav.getByRole("link", { name: "Lessons" })).toHaveAttribute("href", "/lessons");
  });

  it("shows the account menu only to a signed-in user", () => {
    authState.isSignedIn = false;
    const { unmount } = render(<Nav />);
    expect(screen.queryByRole("button", { name: "Open user menu" })).not.toBeInTheDocument();
    unmount();

    authState.isSignedIn = true;
    render(<Nav />);
    expect(screen.getByRole("button", { name: "Open user menu" })).toBeInTheDocument();
  });
});
