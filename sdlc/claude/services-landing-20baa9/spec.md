# Spec: Services and leads on harelcoman.dev

## Objective

Make harelcoman.dev show that Harel is an independent AI-for-developers consultant and lecturer, so he can send it to a prospective client, and so a dedicated page can take ad traffic and turn it into leads. Today the site reads as a front-end engineer's personal site and its only contact path is a mailto link.

Audience: companies first (engineering managers, VP R&D, heads of DevEx). Colleges and meetups are secondary. English only.

Framing, matching his LinkedIn (read 2026-12-11): "Independent AI-for-Developers Consultant & Lecturer". Separately, "Staff Engineer & AI Lead at Verbit". His own practice is called AIDD.

## Success criteria

- Home (`/`) hero has the headline "I help engineering teams build software with AI agents, and do it well.", the title "Staff Engineer & AI Lead at Verbit · AI-for-Developers Lecturer & Consultant" (changed after the PR opened: Harel wants the Verbit role up front and no "independent"), a primary CTA to `/contact` and a secondary CTA to `/workshop`.
- Home shows, in order: hero, services (4 cards), workshop topics, proof (quotes, venues, writing/GitHub), short about (with the Verbit line), contact CTA. "What I optimize for" and "Coming soon" are gone from home.
- Services: team workshops, talks/lectures, AI adoption consulting, frontend architecture. No prices and no pricing copy anywhere (changed after the PR opened: Harel felt "pricing depends on the format" didn't sound good).
- `/workshop` exists: one offer (the AIDD workshop for teams), the topics from `lib/lessons.ts` (titles + one line, no deck links), "format and length tailored to your team" (no session count), the proof section, and the contact form inline. The page keeps the normal nav (changed after the PR opened: Harel isn't running ads soon, and the header vanishing when clicking Workshop felt broken).
- `/contact` exists: the form, a "Book a call" link to Harel's Google Calendar booking page, and haco29@gmail.com shown as a fallback.
- The form asks for name, email, company (optional), and message; it validates on the server, has a hidden honeypot field, and posts to a route handler that emails the lead to haco29@gmail.com via the Resend API. Success and failure states are shown to the user. A submission with the honeypot filled is accepted silently and not sent.
- UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`) from the landing URL are sent with the form and included in the lead email.
- Vercel Analytics custom events: `lead_submitted` on successful submit (with the form's page), `booking_clicked` on the booking link.
- Nav: Home, Workshop, Writing, About, and Contact (styled as a button). Life is in the footer. Lessons appears in the nav only for signed-in users.
- `/about` gets a "Teaching and speaking" section at the top, using the same venues and framing.
- Proof shows two student quotes (verbatim below) and "Taught and spoke at": HIT (FUTURE center), Wix, TAG Video Systems, Soft Skills podcast.
- Metadata: site, home, `/workshop` and `/contact` titles/descriptions reflect the new positioning; JSON-LD Person gets `jobTitle` and `knowsAbout`; `/workshop` and `/contact` are in the sitemap; the chatbot system prompt picks up the services content.
- The two "featured posts" on `/writing` link to the posts themselves, not the series page.
- New pages and the form have RTL tests by role; existing tests are updated; `pnpm check` passes.
- Checked in a browser at desktop and 375px wide: no horizontal scroll, CTAs reachable, form usable by keyboard with labelled fields and an announced result.

### Quotes (verbatim from public LinkedIn posts; Harel approved using them)

- "Working effectively with AI is a skill in its own right, requiring the right mindset, precision, and real know-how." Daniela Yashenko, B.Sc. Computer Science graduate, AIDD course at HIT.
- "Harel did an excellent job breaking this down and providing clear, hands-on guidance on how to work with AI to get the results we actually want." Mordehay Motti Aronsohn, Full Stack & Software Developer, AIDD workshop.

(Daniela's sentence is trimmed from "...and reinforced that working effectively with AI is a skill in its own right...". Matan Katsnelson's post is in Hebrew; not used, since the site is English only and a translation would be our words, not his.)

## Scope

In: home redesign, `/workshop`, `/contact`, contact route handler (Resend via `fetch`, no new dependency), nav and footer changes, `/about` section, content files (`content/services.ts`, `content/testimonials.ts`, venues), metadata/JSON-LD/sitemap, Vercel events + UTM, `/writing` link fix, `.env.example` and a short `docs/contact-operations.md`, tests.

Out: Hebrew/RTL, ad pixels and cookie banner, storing leads in a database, rate limiting / CAPTCHA, pricing, case studies, a separate `/services` or `/consulting` page, a new OG image design (keep the current image, update text only), changes to `/lessons` or `/life` content.

## Commands

- Targeted tests: `pnpm vitest run tests/unit/<File>.test.tsx` or `pnpm vitest run tests/integration/<file>.test.tsx` (confirmed: `pnpm vitest run tests/unit/Nav.test.tsx` passes, 2 tests)
- Full check: `pnpm check` (lint, typecheck, unit + integration tests, prettier check; same as CI)
- Dev server for browser checks: `pnpm dev`

## Boundaries

- Always: copy plain and short; only claims, names and quotes listed in this spec; stage files by name.
- Ask first: any new dependency; any wording that states a fact about Harel not in this spec; changing the OG image.
- Never: handle or commit secrets (Harel adds `RESEND_API_KEY` in Vercel); invent testimonials, clients, numbers or prices; show Harel's phone number; push or open a PR without Harel's OK.

## Decisions

- One PR, not a roadmap — Harel's call.
- Services: workshops, talks, AI adoption consulting, frontend architecture — Harel confirmed all four.
- Audience companies first; English only — Harel.
- Headline "I help engineering teams build software with AI agents, and do it well." — Harel picked it.
- Title and Verbit framing follow his LinkedIn — Harel: "align it to my linkedin".
- No prices; "contact for pricing" — Harel.
- No session count on `/workshop` — Harel; format is "tailored to your team".
- Dedicated `/workshop` page for ads; home stays the page he sends people — Harel.
- Form + Google Calendar booking link + email fallback — Harel.
- Leads go to haco29@gmail.com (already public on the site), hard-coded — Harel.
- Resend through its REST API with `fetch`, not the SDK — avoids a dependency for one call.
- Honeypot + server validation, no CAPTCHA or rate limit — Harel.
- Vercel custom events + UTM, no ad pixels, so no cookie banner — Harel.
- Life to footer; Lessons only for signed-in users (NavUser already reads `useAuth` in the browser, so pages stay static) — Harel.
- Venues HIT, Wix, TAG Video Systems, Soft Skills podcast; two English student quotes — Harel.

## Open questions

- Google Calendar booking page URL — Harel to send; until then the link reads from one constant and the button is hidden if it's empty.
- Resend setup: sending from `harelcoman.dev` needs DNS verification in Resend. Until then Resend's test sender only delivers to the Resend account's own email. Harel's Resend account email, and whether to verify the domain now (unverified).
- Vercel plan: custom events show in the dashboard only on Pro (unverified). Events are harmless on Hobby, but he won't see them.
- Links for the quotes: link each to the student's public post (Harel to send URLs) or show name only.
