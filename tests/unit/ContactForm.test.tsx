import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

const { trackMock } = vi.hoisted(() => ({ trackMock: vi.fn() }));
vi.mock("@vercel/analytics", () => ({ track: trackMock }));

import { ContactForm } from "../../app/components/ContactForm";
import { UtmCapture } from "../../app/components/UtmCapture";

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
      website: "",
    });
    expect(trackMock).toHaveBeenCalledWith("lead_submitted", { page: "/contact" });
  });

  it("sends the UTM parameters of the page the visitor landed on", async () => {
    window.history.pushState({}, "", "/?utm_source=linkedin&utm_campaign=workshop");
    render(<UtmCapture />);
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
