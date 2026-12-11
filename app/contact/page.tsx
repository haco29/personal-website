import type { Metadata } from "next";

import { BookingLink } from "../components/BookingLink";
import { ContactForm } from "../components/ContactForm";
import { Container } from "../components/Container";
import { card, textLink } from "../components/styles";
import { bookingUrl, pricingNote } from "../../content/services";
import { profile } from "../../content/profile";

const description =
  "Get in touch with Harel Coman about AI-driven development workshops, talks and consulting for engineering teams.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  openGraph: { title: "Contact · harelcoman", description, url: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="font-sans">
      <Container>
        <div className="max-w-2xl py-14 sm:py-20">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
            Let&apos;s talk
          </h1>
          <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Tell me about your team and what you&apos;re looking for: a workshop, a talk, or help
            rolling out AI in your engineering process. {pricingNote}
          </p>

          <div className={`mt-10 sm:p-8 ${card}`}>
            <ContactForm />
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            {bookingUrl ? <BookingLink href={bookingUrl} /> : null}
            <p className="text-base text-zinc-600 dark:text-zinc-400">
              Or email me at{" "}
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
