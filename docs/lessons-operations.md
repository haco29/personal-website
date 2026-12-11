# Lessons Operations Guide

`/lessons` shows the workshop slides to signed-in students only. Sign-in is Clerk, set to invite-only. The decks stay in the private `ai-driven` repo; the site reads them from GitHub on request and never stores them in this public repo.

## How it works

- Clerk loads on the whole site (`ClerkProvider` in `app/layout.tsx`, `proxy.ts` on every route) so the header can show a signed-in student their avatar. The header's **Lessons** tab shows only to signed-in students; invitation links lead to sign-in. Public pages stay static: the avatar is checked in the browser.
- The lessons page and the deck route each check sign-in themselves.
- `app/lessons/page.tsx` lists the lessons from `lib/lessons.ts`.
- `app/lessons/decks/[...path]/route.ts` serves a lesson deck or a file under `assets/` from `presentations/` in the slides repo. Other files return 404.
- Responses are `Cache-Control: private` so the CDN never caches them, and `X-Robots-Tag: noindex`. `robots.txt` also disallows `/lessons`.
- GitHub responses are cached on the server for 5 minutes, so a merged deck change shows up within 5 minutes, with no redeploy.

## One-time setup

1. **Clerk app.** Create an application in the [Clerk Dashboard](https://dashboard.clerk.com). Turn on the sign-in methods you want (email code, Google).
2. **Invite-only.** In Clerk, open the **Access mode** page and choose **Invite-only**. Without this, anyone can sign up.
3. **GitHub token.** Create a fine-grained token with access to `haco29/ai-driven` only and **Contents: Read-only**.
4. **Vercel env vars.** Production uses the **production** Clerk keys (`pk_live_…`); Preview uses the **development** keys, because a production instance only works on `harelcoman.dev`. Both need `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` and `LESSONS_GITHUB_TOKEN`.
5. **Production instance.** Cloned from development, so sign-in methods and Invite-only carry over. Its DNS records (`clerk`, `accounts`, `clkmail`, two `_domainkey` CNAMEs, `_dmarc` TXT) are at Namecheap, where `harelcoman.dev` DNS lives. Clerk → **Paths** points sign-in and sign-up at `/lessons/sign-in` and `/lessons/sign-up`, so invitation links open the site.
6. **Google sign-in in production.** Google Cloud project `harelcoman-lessons` (haco29) has the OAuth client "Clerk production", with redirect URI `https://clerk.harelcoman.dev/v1/oauth_callback`. The app is published (not Testing), which needed the `/privacy` page.

For local development, put the same three variables in `.env.local` and run `pnpm dev`.

## Students

- **Add:** Clerk → Users → Invitations → invite their email, with redirect URL `https://harelcoman.dev/lessons/sign-up`.
- **Remove:** delete the user in Clerk. Their session ends and they can't sign up again without a new invitation.

## Adding a lesson

Add an entry to `lib/lessons.ts` with the deck's file name in `ai-driven/presentations/`. The deck must be on `main` (or `LESSONS_REF`).

## Troubleshooting

| Symptom                   | Fix                                                                                                              |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Every deck returns 404    | `LESSONS_GITHUB_TOKEN` is missing or expired, or lacks access to the repo. Check the function logs.              |
| Deck loads without styles | An asset path the deck uses isn't under `assets/`, or its file type isn't in `contentTypes` in `lib/lessons.ts`. |
| Strangers can sign up     | Access mode isn't Invite-only in Clerk.                                                                          |
