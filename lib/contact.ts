// Checks a contact form submission. The endpoint is public, so every field is
// bounded, and nothing that reaches an email header may contain a line break.

import { FIELD_MAX, HONEYPOT_FIELD } from "./contact-fields";
import { UTM_KEYS, UTM_MAX_LENGTH, type Utm } from "./utm";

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

/** The trimmed value, "" when optional and empty, or null when invalid. */
function field(value: unknown, max: number, { singleLine = true, required = true } = {}) {
  if (value === undefined || value === null) value = "";
  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  if (trimmed === "") return required ? null : "";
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

  const fields = {
    name: field(body.name, FIELD_MAX.name),
    email: field(body.email, FIELD_MAX.email),
    company: field(body.company, FIELD_MAX.company, { required: false }),
    message: field(body.message, FIELD_MAX.message, { singleLine: false }),
  };
  const utmValues = UTM_KEYS.map(
    (key) => [key, field(body[key], UTM_MAX_LENGTH, { required: false })] as const,
  );

  const errors = [
    ...Object.entries(fields)
      .filter(([key, value]) => value === null || (key === "email" && !EMAIL.test(value)))
      .map(([key]) => key),
    ...utmValues.filter(([, value]) => value === null).map(([key]) => key),
  ];

  const { name, email, company, message } = fields;
  if (
    errors.length > 0 ||
    name === null ||
    email === null ||
    company === null ||
    message === null
  ) {
    return { kind: "invalid", errors };
  }

  const utm: Utm = {};
  for (const [key, value] of utmValues) if (value) utm[key] = value;

  return {
    kind: "ok",
    lead: { name, email, ...(company ? { company } : {}), message, utm },
  };
}

/** Plain text only: visitor input never becomes HTML in the inbox. */
export function formatLeadEmail(lead: Lead) {
  const utmLines = UTM_KEYS.filter((key) => lead.utm[key]).map((key) => `${key}: ${lead.utm[key]}`);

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
