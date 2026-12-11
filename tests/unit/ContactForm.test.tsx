import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

const { trackMock } = vi.hoisted(() => ({ trackMock: vi.fn() }));
vi.mock("@vercel/analytics", () => ({ track: trackMock }));

import { captureUtm } from "../../lib/utm";
import { ContactForm } from "../../app/components/ContactForm";

async function fillAndSubmit() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Name"), "Dana Levi");
  await user.type(screen.getByLabelText("Email"), "dana@example.com");
  await user.type(screen.getByLabelText(/Company/), "Acme");
  await user.type(screen.getByLabelText("Message"), "We want a workshop.");
  await user.click(screen.getByRole("button", { name: "Send" }));
}

function sentBody(fetchMock: ReturnType<typeof vi.fn>) {
  return JSON.parse(fetchMock.mock.calls[0][1].body);
}

describe("ContactForm", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    sessionStorage.clear();
    window.history.pushState({}, "", "/contact");
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockResolvedValue(Response.json({ ok: true }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("sends the lead, confirms it, and records the conversion", async () => {
    render(<ContactForm />);

    await fillAndSubmit();

    expect(await screen.findByRole("status")).toHaveTextContent(/your message was sent/i);
    expect(fetchMock).toHaveBeenCalledWith("/api/contact", expect.anything());
    expect(sentBody(fetchMock)).toMatchObject({
      name: "Dana Levi",
      email: "dana@example.com",
      company: "Acme",
      message: "We want a workshop.",
      hp_extra_info: "",
    });
    expect(trackMock).toHaveBeenCalledWith("lead_submitted", { page: "/contact" });
  });

  it("sends the UTM parameters of the page the visitor landed on", async () => {
    window.history.pushState({}, "", "/?utm_source=linkedin&utm_campaign=workshop");
    captureUtm(window.location.search);
    window.history.pushState({}, "", "/contact");
    render(<ContactForm />);

    await fillAndSubmit();

    expect(sentBody(fetchMock)).toMatchObject({
      utm_source: "linkedin",
      utm_campaign: "workshop",
    });
  });

  it("disables Send while the message is on its way", async () => {
    fetchMock.mockReturnValue(new Promise(() => {}));
    render(<ContactForm />);

    await fillAndSubmit();

    expect(screen.getByRole("button", { name: "Sending…" })).toBeDisabled();
  });

  it("keeps long tracking values from blocking the lead", async () => {
    window.history.pushState({}, "", `/?utm_content=${"a".repeat(300)}`);
    captureUtm(window.location.search);
    render(<ContactForm />);

    await fillAndSubmit();

    expect(sentBody(fetchMock).utm_content).toHaveLength(200);
  });

  it("says which field to fix when the server rejects one", async () => {
    fetchMock.mockResolvedValue(Response.json({ ok: false, errors: ["email"] }, { status: 400 }));
    render(<ContactForm />);

    await fillAndSubmit();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Please check your email address and try again.",
    );
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
    expect(trackMock).not.toHaveBeenCalled();
  });

  it("clears the highlighted fields when the visitor tries again", async () => {
    fetchMock
      .mockResolvedValueOnce(Response.json({ ok: false, errors: ["email"] }, { status: 400 }))
      .mockResolvedValueOnce(Response.json({ ok: false }, { status: 502 }));
    render(<ContactForm />);

    await fillAndSubmit();
    expect(await screen.findByLabelText("Email")).toHaveAttribute("aria-invalid", "true");

    await userEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByText(/didn.t go through/)).toBeVisible();
    expect(screen.getByLabelText("Email")).not.toHaveAttribute("aria-invalid");
  });

  it("offers the email address when sending fails", async () => {
    fetchMock.mockResolvedValue(Response.json({ ok: false }, { status: 502 }));
    render(<ContactForm />);

    await fillAndSubmit();

    expect(await screen.findByRole("alert")).toHaveTextContent(/didn.t go through/i);
    expect(screen.getByRole("link", { name: "haco29@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:haco29@gmail.com",
    );
    expect(trackMock).not.toHaveBeenCalled();
  });
});
