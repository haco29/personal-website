# Plan: Services and leads on harelcoman.dev

## Status

### Phase 1: Lead capture

- [x] Task 1: Validate a contact submission
- [x] Task 2: Contact API route that emails a lead via Resend
- [x] Task 3: Contact form with UTM capture
- [x] Task 4: /contact page with booking link
- [x] Checkpoint: valid, invalid, honeypot and Resend-failure paths are covered by tests; /contact renders the form and email fallback; `pnpm check` passes

### Phase 2: Pages

- [x] Task 5: Nav and footer for the services site
- [x] Task 6: Proof and workshop topics components
- [x] Task 7: /workshop landing page
- [x] Task 8: Home page as the services pitch
- [x] Checkpoint: home, /workshop and /contact render with the spec's sections and CTAs; nav matches the spec signed in and out and on /workshop; `pnpm check` passes; nav checked at 375px in a browser

### Phase 3: Supporting pages and metadata

- [x] Task 9: Teaching section on /about, privacy note, writing links
- [x] Task 10: Metadata, JSON-LD, sitemap and chatbot content
- [x] Checkpoint: every success criterion in spec.md maps to code and a test or a browser check; JSON-LD checked in the rendered HTML; `pnpm check` passes; desktop and 375px checked in a browser

## Tasks

### Task 1: Validate a contact submission

- Acceptance: `parseContact(input)` accepts name (1–100 chars), email (one address, ≤254 chars, no `, ; < > \r \n`, basic `x@y.z` shape), optional company (≤100), message (1–5000), optional `utm_source|medium|campaign|term|content` strings (≤200 each); trims values; drops unknown keys; returns a typed result or a list of field errors
- Acceptance: CR/LF are rejected in name, company and UTM values (they reach the subject or headers); `honeypot` non-empty is reported as spam, not as an error
- Acceptance: `formatLeadEmail(lead)` returns a plain-text body and a subject; no HTML anywhere
- Verify: `pnpm vitest run tests/unit/contact.test.ts`
- Files: `lib/contact.ts`, `tests/unit/contact.test.ts`
- Grounded: no validation library in `package.json`; hand-written checks keep it dependency-free. `lib/` holds shared server logic (`lib/lessons.ts`, `lib/chat-model.ts`).

### Task 2: Contact API route that emails a lead via Resend

- Acceptance: POST `/api/contact` with `Content-Type: application/json` and a valid body sends one request to `https://api.resend.com/emails` with `to: haco29@gmail.com`, `reply_to` the visitor's email, `text` only (no `html`), and returns 200 `{ ok: true }`; a filled honeypot returns 200 and sends nothing
- Acceptance: a wrong content type, a body over 16 KB, non-JSON, or invalid fields return 400 (415 for content type) and send nothing; the recipient comes only from the server
- Acceptance: missing `RESEND_API_KEY`, a non-2xx from Resend, or a thrown/timed-out fetch (`AbortSignal.timeout(10_000)`) returns 502 `{ ok: false }` and logs only the cause or Resend's status code, never the key or the lead's fields
- Verify: `pnpm vitest run tests/integration/contact-route.test.ts`
- Files: `app/api/contact/route.ts`, `tests/integration/contact-route.test.ts`, `.env.example`, `docs/contact-operations.md`
- Grounded: follows `app/api/chat/route.ts` (`export const runtime = "nodejs"`, POST handler) and `tests/integration/lesson-decks-route.test.ts` (`vi.stubEnv`, `vi.stubGlobal("fetch", ...)`). `proxy.ts:12` runs `clerkMiddleware` on `/api/*` but protects nothing, same as `/api/chat`. Sender defaults to `harelcoman.dev <onboarding@resend.dev>` with optional `CONTACT_FROM_EMAIL` override, since the domain is not verified in Resend (spec open question). `.env*` is gitignored except `.env.example` (`.gitignore:37-39`).

### Task 3: Contact form with UTM capture

- Acceptance: `ContactForm` has labelled Name, Email, Company (optional) and Message fields and a visually hidden, `aria-hidden`, `tabIndex=-1` honeypot; submit is disabled while pending; success shows a message in a `role="status"` region and calls `track("lead_submitted", { page })`; failure shows an error with the email address as visible text and link
- Acceptance: `UtmCapture` (in the root layout) stores `utm_*` params from the first URL that has them in `sessionStorage`; the form sends the stored values, falling back to the current URL
- Verify: `pnpm vitest run tests/unit/ContactForm.test.tsx`
- Files: `app/components/ContactForm.tsx`, `app/components/UtmCapture.tsx`, `lib/utm.ts`, `app/layout.tsx`, `tests/unit/ContactForm.test.tsx`
- Grounded: `track` is exported from `@vercel/analytics` (`node_modules/@vercel/analytics/dist/index.d.ts:59`), already a dependency. Reading `window.location`/`sessionStorage` in effects and handlers keeps pages static (no `useSearchParams` Suspense boundary). jsdom tests set the URL with `history.pushState`; `fetch` is stubbed and `@vercel/analytics` mocked as a boundary; `@testing-library/user-event` is installed.

### Task 4: /contact page with booking link

- Acceptance: `/contact` renders an h1, the form, and "haco29@gmail.com" as visible text linking to `mailto:`; a "Book a call" link renders only when `bookingUrl` is set, and clicking it calls `track("booking_clicked")`
- Verify: `pnpm vitest run tests/integration/contact-page.test.tsx`
- Files: `app/contact/page.tsx`, `app/components/BookingLink.tsx`, `content/services.ts`, `tests/integration/contact-page.test.tsx`
- Grounded: email read from `profile.links` like `app/page.tsx:23`; `bookingUrl` ships as `""` (spec open question).

### Task 5: Nav and footer for the services site

- Acceptance: nav shows Home, Workshop, Writing, About and a Contact link styled as a button; Lessons only when signed in; Life not in the nav but in the footer
- Acceptance: ~~on `/workshop` the header shows only the logo: no links, no Contact button, no user button~~ dropped after the PR opened; `/workshop` keeps the normal nav (see spec)
- Verify: `pnpm vitest run tests/unit/Nav.test.tsx`
- Files: `app/components/Nav.tsx`, `app/components/NavLinks.tsx`, `app/components/NavUser.tsx`, `app/components/Footer.tsx`, `tests/unit/Nav.test.tsx`
- Grounded: `NavUser.tsx` reads `useAuth` in a client component so pages stay static; the new client `NavLinks` does the same with `useAuth` and `usePathname`, and `NavUser` also returns null on `/workshop`. `tests/unit/Nav.test.tsx:21,23` assert Life and Lessons in the nav and are rewritten; it gains a `next/navigation` mock. Footer and ChatWidget stay on `/workshop` (spec asks only for a slim header).

### Task 6: Proof and workshop topics components

- Acceptance: `Proof` renders the two quotes verbatim with name and role, "Taught and spoke at" with HIT (FUTURE center), Wix, TAG Video Systems, Soft Skills podcast, and links to the DEV.to series and GitHub; with no quotes it renders no quotes block
- Acceptance: `WorkshopTopics` lists the titles and summaries from `lib/lessons.ts` with no links
- Verify: `pnpm vitest run tests/unit/Proof.test.tsx`
- Files: `content/testimonials.ts`, `content/services.ts`, `app/components/Proof.tsx`, `app/components/WorkshopTopics.tsx`, `tests/unit/Proof.test.tsx`
- Grounded: `lessons` in `lib/lessons.ts:23` has number/title/summary/file; importing it into server components is safe (token use is inside `fetchDeckFile` only). GitHub/DEV.to links from `profile.links`.

### Task 7: /workshop landing page

- Acceptance: `/workshop` renders the AIDD workshop offer for teams, `WorkshopTopics`, "format and length tailored to your team", no prices, `Proof` and the contact form
- Verify: `pnpm vitest run tests/integration/workshop-page.test.tsx`
- Files: `app/workshop/page.tsx`, `tests/integration/workshop-page.test.tsx`
- Grounded: the test renders `ContactForm`, so it mocks `@vercel/analytics` like Task 3.

### Task 8: Home page as the services pitch

- Acceptance: hero has the h1 "I help engineering teams build software with AI agents, and do it well.", the title (now "Staff Engineer & AI Lead at Verbit · AI-for-Developers Lecturer & Consultant", see spec), a primary link to `/contact` and a secondary link to `/workshop`
- Acceptance: section headings appear in order: services (4 cards: team workshops, talks and lectures, AI adoption consulting, frontend architecture, no pricing copy (see spec), workshop topics, proof, short about (with "Staff Engineer & AI Lead at Verbit" and a link to /about), contact CTA; "What I optimize for" and "Coming soon" are gone
- Verify: `pnpm vitest run tests/integration/home-page.test.tsx`
- Files: `app/page.tsx`, `content/profile.ts`, `content/services.ts`, `tests/integration/home-page.test.tsx`
- Grounded: `tests/integration/home-page.test.tsx` asserts the "Email me" mailto CTA, which is replaced, so it is rewritten. `profile.title` (used by `/about` and `lib/system-prompt.ts`) becomes the LinkedIn headline; a new `profile.role` holds "Staff Engineer & AI Lead at Verbit". `profile.highlights` stays for the system prompt.

### Task 9: Teaching section on /about, privacy note, writing links

- Acceptance: `/about` opens with a "Teaching and speaking" section (framing line and venues) above the existing content
- Acceptance: `/privacy` says what the contact form sends and where, without adding a second link named "haco29@gmail.com"; the two featured posts on `/writing` link to their own DEV.to URLs
- Verify: `pnpm vitest run tests/integration/about-page.test.tsx tests/integration/privacy-page.test.tsx tests/integration/writing-page.test.tsx`
- Files: `app/about/page.tsx`, `app/privacy/page.tsx`, `content/writing.ts`, `tests/integration/about-page.test.tsx`, `tests/integration/writing-page.test.tsx`
- Grounded: post URLs from the DEV.to API on 2026-12-11 (`/api/articles?username=haco29`): `https://dev.to/haco29/the-red-queen-code-review-pattern-perpetual-evolution-in-ai-powered-development-2ego`, `https://dev.to/haco29/stop-vibe-coding-what-worked-for-me-as-a-front-end-tech-lead-1ljh`. `tests/integration/privacy-page.test.tsx:11` uses `getByRole("link", { name: "haco29@gmail.com" })`, so the new paragraph names the address without a second link. The privacy edit is outside the spec's listed scope; flagged in the run report.

### Task 10: Metadata, JSON-LD, sitemap and chatbot content

- Acceptance: root, home, `/workshop` and `/contact` metadata describe the consulting and lecturing offer; JSON-LD Person has `jobTitle` and `knowsAbout` (checked in the rendered HTML at the Phase 3 checkpoint); the sitemap lists `/workshop` and `/contact`
- Acceptance: the chatbot system prompt includes the services, venues and the contact page
- Verify: `pnpm vitest run tests/unit/sitemap.test.ts tests/unit/system-prompt.test.ts`
- Files: `app/layout.tsx`, `app/page.tsx`, `app/sitemap.ts`, `lib/system-prompt.ts`, `tests/unit/sitemap.test.ts`, `tests/unit/system-prompt.test.ts`
- Grounded: metadata lives in each page's `metadata` export and `app/layout.tsx`; `/workshop` and `/contact` get their metadata when created in Tasks 4 and 7. `app/sitemap.ts` is a static list of four URLs. `lib/system-prompt.ts` builds sections from `content/*`. No tests exist for sitemap or system prompt yet.

## Risks

- Resend sender not verified, so production mail only reaches the Resend account's own address — documented in `docs/contact-operations.md`; the route returns 502 and the form shows the email fallback.
- Spam through the public endpoint — fixed recipient, text-only body, no auto-reply, JSON-only (cross-site HTML forms can't post it without a preflight), length and body caps, honeypot; rate limiting is a follow-up if needed.
- Copy written by Claude from the LinkedIn profile and site content (service cards, short about, workshop intro) — listed in the run report for Harel to edit.
- 10 tasks is above the ~8-task guideline for one PR — kept as one PR because Harel chose one PR over a roadmap.

## Open questions

- Google Calendar booking URL (spec) — `bookingUrl` ships empty, so the booking button stays hidden.
- Quote links (spec) — names shown without links until Harel sends post URLs.
- Footer and chat widget on `/workshop` — kept, since the spec asks only for a slim header; hide them later if ads show they distract.
