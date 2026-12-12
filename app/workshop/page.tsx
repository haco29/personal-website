import type { Metadata } from "next";

import { ContactForm } from "../components/ContactForm";
import { Container } from "../components/Container";
import { HeroBackdrop } from "../components/HeroBackdrop";
import { Section } from "../components/Section";
import { TestimonialMarquee } from "../components/TestimonialMarquee";
import { VenueMarquee } from "../components/VenueMarquee";
import { WorkshopTopics } from "../components/WorkshopTopics";
import { card, primaryButton } from "../components/styles";

const description =
  "A hands-on AI-Driven Development workshop for engineering teams: work with AI agents in a structured, reviewable way instead of vibe coding.";

export const metadata: Metadata = {
  title: "AI-Driven Development workshop for teams",
  description,
  openGraph: {
    title: "AI-Driven Development workshop for teams · harelcoman",
    description,
    url: "/workshop",
  },
};

export default function WorkshopPage() {
  return (
    <div className="font-sans">
      <div className="relative overflow-hidden">
        <HeroBackdrop />
        <Container>
          <div className="relative max-w-3xl py-14 sm:py-20">
            <p className="text-sm font-medium tracking-wide text-emerald-700 dark:text-emerald-300">
              For engineering teams
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
              AI-Driven Development workshop
            </h1>
            <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              A hands-on workshop that teaches your developers to work with AI agents in a
              structured, reviewable way, instead of vibe coding. Format and length are tailored to
              your team.
            </p>
            <a href="#contact" className={`mt-8 ${primaryButton}`}>
              Talk to me about your team
            </a>
          </div>
        </Container>
      </div>

      <Container>
        <VenueMarquee />

        <Section title="What we cover" eyebrow="Topics">
          <WorkshopTopics />
        </Section>

        <Section title="From people who took it">
          <TestimonialMarquee title="From people who took it" showTitle={false} />
        </Section>

        <Section title="Bring the workshop to your team" eyebrow="Contact" id="contact">
          <p className="max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Tell me about your team and what you want from it. I&apos;ll reply by email.
          </p>
          <div className={`mt-6 max-w-2xl sm:p-8 ${card}`}>
            <ContactForm />
          </div>
        </Section>
      </Container>
    </div>
  );
}
