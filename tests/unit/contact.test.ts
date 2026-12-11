import { formatLeadEmail, parseContact } from "../../lib/contact";

const valid = {
  name: "Dana Levi",
  email: "dana@example.com",
  company: "Acme",
  message: "We want a workshop for our team.",
};

describe("parseContact", () => {
  it("accepts a valid submission, trims it and keeps only known fields", () => {
    const result = parseContact({
      ...valid,
      name: "  Dana Levi  ",
      utm_source: "linkedin",
      utm_campaign: "workshop",
      extra: "dropped",
    });

    expect(result).toEqual({
      kind: "ok",
      lead: {
        name: "Dana Levi",
        email: "dana@example.com",
        company: "Acme",
        message: "We want a workshop for our team.",
        utm: { utm_source: "linkedin", utm_campaign: "workshop" },
      },
    });
  });

  it("treats a filled honeypot as spam", () => {
    expect(parseContact({ ...valid, hp_extra_info: "http://spam.example" })).toEqual({
      kind: "spam",
    });
  });

  it.each([
    ["missing name", { ...valid, name: "" }, "name"],
    ["name too long", { ...valid, name: "a".repeat(101) }, "name"],
    ["line break in name", { ...valid, name: "Dana\r\nBcc: x@y.com" }, "name"],
    ["not an email", { ...valid, email: "dana" }, "email"],
    ["two addresses", { ...valid, email: "a@x.com, b@y.com" }, "email"],
    ["angle brackets", { ...valid, email: "Dana <a@x.com>" }, "email"],
    ["email too long", { ...valid, email: `${"a".repeat(250)}@x.com` }, "email"],
    ["company too long", { ...valid, company: "a".repeat(101) }, "company"],
    ["missing message", { ...valid, message: "   " }, "message"],
    ["message too long", { ...valid, message: "a".repeat(5001) }, "message"],
    ["utm too long", { ...valid, utm_source: "a".repeat(201) }, "utm_source"],
    ["line break in utm", { ...valid, utm_medium: "cpc\nx" }, "utm_medium"],
    ["non-string field", { ...valid, message: 42 }, "message"],
  ])("rejects %s", (_label, input, field) => {
    const result = parseContact(input);

    expect(result.kind).toBe("invalid");
    expect(result.kind === "invalid" && result.errors).toContain(field);
  });

  it("rejects input that is not an object", () => {
    expect(parseContact(null).kind).toBe("invalid");
    expect(parseContact("hello").kind).toBe("invalid");
  });
});

describe("formatLeadEmail", () => {
  it("builds a plain-text email that keeps visitor HTML inert", () => {
    const email = formatLeadEmail({
      name: "Dana Levi",
      email: "dana@example.com",
      message: 'Click <a href="https://evil.example">here</a>',
      utm: { utm_source: "linkedin" },
    });

    expect(email.subject).toBe("New lead from harelcoman.dev: Dana Levi");
    expect(email.text).toContain('Click <a href="https://evil.example">here</a>');
    expect(email.text).toContain("Company: -");
    expect(email.text).toContain("utm_source: linkedin");
    expect(email).not.toHaveProperty("html");
  });
});
