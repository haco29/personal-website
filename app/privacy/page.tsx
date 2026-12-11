import type { Metadata } from "next";

import { Container } from "../components/Container";
import { textLink } from "../components/styles";
import { profile } from "../../content/profile";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What harelcoman.dev keeps when you sign in to the lessons or use the contact form.",
};

export default function PrivacyPage() {
  return (
    <div className="font-sans">
      <Container>
        <div className="max-w-2xl py-14 sm:py-20">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
            Privacy
          </h1>
          <div className="mt-6 space-y-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            <p>
              The lessons on this site need a sign-in, which is handled by Clerk. When you sign in,
              Clerk keeps your name and email address, and your Google profile picture if you sign
              in with Google. I use them only to give you access to the lessons. I don&apos;t sell
              or share them.
            </p>
            <p>
              If you use the contact form, your name, email, company and message are sent to my
              email through Resend, an email service, so I can reply. If you came from a campaign
              link, its UTM tags (which ad or post sent you) are sent too. The site itself
              doesn&apos;t store them, and I don&apos;t sell or share them.
            </p>
            <p>
              To delete your account, email me at{" "}
              <a href={`mailto:${profile.email}`} className={textLink}>
                {profile.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
