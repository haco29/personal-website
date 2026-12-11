// Checks a contact form submission. The endpoint is public, so every field is
// bounded, and nothing that reaches an email header may contain a line break.

export const HONEYPOT_FIELD = "website";

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type Utm = Partial<Record<UtmKey, string>>;

export type Lead = {
  name: string;
  email: string;
  company?: string;
  message: string;
  utm: Utm;
};

export type ParseResult =
  | { kind: "ok"; lead: Lead }
  | { kind: "spam" }
  | { kind: "invalid"; errors: string[] };

const LINE_BREAK = /[\r\n]/;
// One plain address: no lists, display names or header characters.
const EMAIL = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

function text(value: unknown, max: number, { singleLine = true, required = true } = {}) {
  if (value === undefined || value === null || value === "") {
    return required ? null : "";
  }
  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  if (required && trimmed === "") return null;
  if (trimmed.length > max) return null;
  if (singleLine && LINE_BREAK.test(trimmed)) return null;
  return trimmed;
}

export function parseContact(input: unknown): ParseResult {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { kind: "invalid", errors: ["body"] };
  }
  const body = input as Record<string, unknown>;

  if (typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD] !== "") {
    return { kind: "spam" };
  }

  const errors: string[] = [];

  const name = text(body.name, 100);
  if (name === null) errors.push("name");

  const email = text(body.email, 254);
  if (email === null || !EMAIL.test(email)) errors.push("email");

  const company = text(body.company, 100, { required: false });
  if (company === null) errors.push("company");

  const message = text(body.message, 5000, { singleLine: false });
  if (message === null) errors.push("message");

  const utm: Utm = {};
  for (const key of UTM_KEYS) {
    const value = text(body[key], 200, { required: false });
    if (value === null) errors.push(key);
    else if (value) utm[key] = value;
  }

  if (errors.length > 0) return { kind: "invalid", errors };

  return {
    kind: "ok",
    lead: {
      name: name!,
      email: email!,
      ...(company ? { company } : {}),
      message: message!,
      utm,
    },
  };
}

/** Plain text only: visitor input never becomes HTML in the inbox. */
export function formatLeadEmail(lead: Lead) {
  const utmLines = UTM_KEYS.filter((key) => lead.utm[key]).map(
    (key) => `${key}: ${lead.utm[key]}`,
  );

  const text = [
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Company: ${lead.company ?? "-"}`,
    "",
    lead.message,
    "",
    "Source:",
    ...(utmLines.length > 0 ? utmLines : ["(no UTM parameters)"]),
  ].join("\n");

  return { subject: `New lead from harelcoman.dev: ${lead.name}`, text };
}
