import { formatLeadEmail, parseContact } from "../../../lib/contact";
import { profile } from "../../../content/profile";

// Emails contact form leads to Harel through Resend. See docs/contact-operations.md.
export const runtime = "nodejs";

// Resend's test sender works until harelcoman.dev is verified in Resend.
const DEFAULT_FROM = "harelcoman.dev <onboarding@resend.dev>";
const MAX_BODY_BYTES = 16 * 1024;

function json(body: unknown, status: number) {
  return Response.json(body, { status });
}

/** The body as text, or null as soon as it passes `max` bytes. */
async function readBody(req: Request, max: number): Promise<string | null> {
  if (!req.body) return "";
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

export async function POST(req: Request) {
  // JSON only: a cross-site HTML form can't send it without a CORS preflight.
  if (!req.headers.get("content-type")?.startsWith("application/json")) {
    return json({ ok: false }, 415);
  }

  // Reject by the declared size before reading, and stop reading once the real size passes it.
  if (Number(req.headers.get("content-length")) > MAX_BODY_BYTES) {
    return json({ ok: false }, 400);
  }
  const raw = await readBody(req, MAX_BODY_BYTES);
  if (raw === null) {
    return json({ ok: false }, 400);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false }, 400);
  }

  const result = parseContact(body);
  if (result.kind === "spam") return json({ ok: true }, 200);
  if (result.kind === "invalid") return json({ ok: false, errors: result.errors }, 400);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return json({ ok: false }, 502);
  }

  const { subject, text } = formatLeadEmail(result.lead);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
        to: [profile.email],
        reply_to: result.lead.email,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      // The status only: the request holds the lead's details.
      console.error(`Contact form: Resend returned ${response.status}`);
      return json({ ok: false }, 502);
    }
  } catch (error) {
    console.error(`Contact form: request to Resend failed (${(error as Error).name})`);
    return json({ ok: false }, 502);
  }

  return json({ ok: true }, 200);
}
