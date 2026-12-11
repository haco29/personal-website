import { render, screen, within } from "@testing-library/react";
import { vi } from "vitest";

const { authState, routeState } = vi.hoisted(() => ({
  authState: { isSignedIn: false },
  routeState: { pathname: "/" },
}));
vi.mock("@clerk/nextjs", () => ({
  useAuth: () => authState,
  UserButton: () => <button type="button">Open user menu</button>,
}));
vi.mock("next/navigation", () => ({ usePathname: () => routeState.pathname }));

import { Footer } from "../../app/components/Footer";
import { Nav } from "../../app/components/Nav";

describe("Nav", () => {
  beforeEach(() => {
    authState.isSignedIn = false;
    routeState.pathname = "/";
  });

  it("leads visitors to the services pages and to contact", () => {
    render(<Nav />);

    const nav = within(screen.getByRole("navigation"));
    expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(nav.getByRole("link", { name: "Workshop" })).toHaveAttribute("href", "/workshop");
    expect(nav.getByRole("link", { name: "Writing" })).toHaveAttribute("href", "/writing");
    expect(nav.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
    expect(nav.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
    expect(nav.queryByRole("link", { name: "Life" })).not.toBeInTheDocument();
  });

  it("shows Lessons and the account menu only to a signed-in user", () => {
    const { unmount } = render(<Nav />);
    expect(screen.queryByRole("link", { name: "Lessons" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Open user menu" })).not.toBeInTheDocument();
    unmount();

    authState.isSignedIn = true;
    render(<Nav />);
    expect(screen.getByRole("link", { name: "Lessons" })).toHaveAttribute("href", "/lessons");
    expect(screen.getByRole("button", { name: "Open user menu" })).toBeInTheDocument();
  });

  it("shows only the logo on the workshop landing page", () => {
    authState.isSignedIn = true;
    routeState.pathname = "/workshop";

    render(<Nav />);

    expect(screen.getByRole("link", { name: "harelcoman" })).toHaveAttribute("href", "/");
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Open user menu" })).not.toBeInTheDocument();
  });
});

describe("Footer", () => {
  it("links to Life", () => {
    render(<Footer />);

    expect(screen.getByRole("link", { name: "Life" })).toHaveAttribute("href", "/life");
  });
});
