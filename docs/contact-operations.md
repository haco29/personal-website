# Contact Form Operations Guide

The contact form on `/contact` and `/workshop` emails each lead to haco29@gmail.com through [Resend](https://resend.com). Nothing is stored on the site.

## How it works

- `app/components/ContactForm.tsx` posts JSON to `app/api/contact/route.ts`.
- `lib/contact.ts` checks the fields: bounded lengths, one plain email address, no line breaks in anything that reaches a header. A hidden `hp_extra_info` field catches bots; a submission that fills it gets a success response and sends nothing.
- The route accepts only `application/json` bodies up to 16 KB, so a cross-site HTML form can't post to it.
- The email is plain text, to the fixed address above, with the visitor's address as reply-to. The visitor gets no email.
- UTM parameters from the visitor's first page with them (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`) are kept in `sessionStorage` (each trimmed to 200 characters) and included in the lead email, so you can see which ad brought the lead.
- Vercel Analytics gets a `lead_submitted` event on success and `booking_clicked` when someone clicks the booking link. Custom events show in the Vercel dashboard on the Pro plan.
- If Resend fails, the form tells the visitor to email directly, and the function log says why (the status code only, never the lead's details).

## One-time setup

1. **Resend account.** Sign up at resend.com and create an API key with **Sending access** only.
2. **Vercel env var.** Add `RESEND_API_KEY` to Production and Preview.
3. **Sending domain.** Until `harelcoman.dev` is verified in Resend, mail is sent from `onboarding@resend.dev`, which Resend delivers only to the email the Resend account is registered with. To send from the site's domain: Resend → Domains → add `harelcoman.dev`, add the DNS records it shows at Namecheap, then set `CONTACT_FROM_EMAIL` (for example `harelcoman.dev <leads@harelcoman.dev>`) in Vercel.
4. **Booking link.** Set `bookingUrl` in `content/services.ts` to your Google Calendar booking page. While it is empty, the "Book a call" button is hidden.

For local development, put `RESEND_API_KEY` in `.env.local` and run `pnpm dev`.

## Troubleshooting

| Symptom                                    | Fix                                                                                               |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| Form says "couldn't send"                  | Check the function logs. `RESEND_API_KEY is not set`: add it in Vercel. A status code: see below. |
| Log says Resend returned 401 or 403        | The key is wrong or revoked, or the sender domain isn't verified.                                 |
| No email arrives, but the form says thanks | Look in spam. With the test sender, mail only reaches the Resend account's own address.           |
| Lots of spam leads                         | Add rate limiting (for example Vercel KV or Upstash) or Cloudflare Turnstile to the route.        |
