import { vi } from "vitest";

import { POST } from "../../app/api/contact/route";

const lead = {
  name: "Dana Levi",
  email: "dana@example.com",
  message: "We want a workshop.",
  utm_source: "linkedin",
};

function post(body: unknown, headers: Record<string, string> = {}) {
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

describe("contact route (integration)", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "re_test_key");
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ id: "1" }), { status: 200 }));
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("emails a valid lead to Harel as plain text, with the visitor as reply-to", async () => {
    const response = await post(lead);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers).toMatchObject({ Authorization: "Bearer re_test_key" });

    const sent = JSON.parse(init.body);
    expect(sent.to).toEqual(["haco29@gmail.com"]);
    expect(sent.reply_to).toBe("dana@example.com");
    expect(sent.text).toContain("utm_source: linkedin");
    expect(sent).not.toHaveProperty("html");
  });

  it("never sends to an address from the request", async () => {
    await post({ ...lead, to: "victim@example.com" });

    const sent = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(sent.to).toEqual(["haco29@gmail.com"]);
  });

  it("accepts a filled honeypot silently and sends nothing", async () => {
    const response = await post({ ...lead, hp_extra_info: "http://spam.example" });

    expect(response.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects invalid fields and sends nothing", async () => {
    const response = await post({ ...lead, email: "a@x.com, b@y.com" });

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ ok: false, errors: ["email"] });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a body that isn't JSON", async () => {
    expect((await post("not json")).status).toBe(400);
    expect((await post(lead, { "Content-Type": "text/plain" })).status).toBe(415);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a body over 16 KB, by its declared or its real size", async () => {
    expect((await post(lead, { "Content-Length": "20000" })).status).toBe(400);
    expect((await post({ ...lead, message: "a".repeat(17_000) })).status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("stops reading a body with no declared size once it passes 16 KB", async () => {
    const chunk = new TextEncoder().encode("a".repeat(8 * 1024));
    let pulled = 0;
    const stream = new ReadableStream<Uint8Array>({
      pull(controller) {
        pulled += 1;
        controller.enqueue(chunk);
      },
    });

    const response = await POST(
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: stream,
        duplex: "half",
      } as RequestInit),
    );

    expect(response.status).toBe(400);
    expect(pulled).toBeLessThan(10);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 502 without calling Resend when the key is missing", async () => {
    vi.stubEnv("RESEND_API_KEY", "");

    const response = await post(lead);

    expect(response.status).toBe(502);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 502 and logs only the status when Resend fails", async () => {
    fetchMock.mockResolvedValue(new Response("nope", { status: 403 }));

    const response = await post(lead);

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ ok: false });
    const logged = vi.mocked(console.error).mock.calls.flat().join(" ");
    expect(logged).toContain("403");
    expect(logged).not.toContain("re_test_key");
    expect(logged).not.toContain("dana@example.com");
  });

  it("returns 502 when the request to Resend throws", async () => {
    fetchMock.mockRejectedValue(new Error("network down"));

    expect((await post(lead)).status).toBe(502);
  });
});
