import type { Metadata } from "next";

import { BookingLink } from "../components/BookingLink";
import { ContactForm } from "../components/ContactForm";
import { Container } from "../components/Container";
import { bookingUrl } from "../../content/services";
import { profile } from "../../content/profile";

const description =
  "Get in touch with Harel Coman about AI-driven development workshops, talks and consulting for engineering teams.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  openGraph: { title: "Contact · harelcoman", description, url: "/contact" },
};

export default function ContactPage() {
  const emailHref =
    profile.links.find((l) => l.label === "Email")?.href ?? "mailto:haco29@gmail.com";
  const email = emailHref.replace(/^mailto:/, "");

  return (
    <div className="font-sans">
      <Container>
        <div className="max-w-2xl py-14 sm:py-20">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
            Let&apos;s talk
          </h1>
          <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Tell me about your team and what you&apos;re looking for: a workshop, a talk, or help
            rolling out AI in your engineering process. Pricing depends on the format, so we&apos;ll
            work it out on a call.
          </p>

          <div className="mt-10 rounded-3xl border border-black/10 bg-white p-6 shadow-sm shadow-black/5 sm:p-8 dark:border-white/15 dark:bg-black dark:shadow-none">
            <ContactForm />
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            {bookingUrl ? <BookingLink href={bookingUrl} /> : null}
            <p className="text-base text-zinc-600 dark:text-zinc-400">
              Or email me at{" "}
              <a
                href={emailHref}
                className="font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
              >
                {email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
