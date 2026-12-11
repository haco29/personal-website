import type { Metadata } from "next";

import { ContactForm } from "../components/ContactForm";
import { Container } from "../components/Container";
import { Proof } from "../components/Proof";
import { Section } from "../components/Section";
import { WorkshopTopics } from "../components/WorkshopTopics";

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

// The page ads point to: one offer, one action. The header shows only the logo here.
export default function WorkshopPage() {
  return (
    <div className="font-sans">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_-10%,rgba(16,185,129,0.20),transparent_50%),radial-gradient(800px_circle_at_80%_0%,rgba(34,211,238,0.18),transparent_45%)] dark:bg-[radial-gradient(900px_circle_at_20%_-10%,rgba(16,185,129,0.18),transparent_50%),radial-gradient(800px_circle_at_80%_0%,rgba(34,211,238,0.14),transparent_45%)]" />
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
              your team. Pricing depends on the format, so we&apos;ll work it out on a call.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-zinc-950 px-6 text-base font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Talk to me about your team
            </a>
          </div>
        </Container>
      </div>

      <Container>
        <Section title="What we cover" eyebrow="Topics">
          <WorkshopTopics />
        </Section>

        <Section title="From people who took it" eyebrow="Proof">
          <Proof />
        </Section>

        <section id="contact" className="scroll-mt-24 py-10 sm:py-14">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            Bring the workshop to your team
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Tell me about your team and what you want from it. I&apos;ll reply by email.
          </p>
          <div className="mt-6 max-w-2xl rounded-3xl border border-black/10 bg-white p-6 shadow-sm shadow-black/5 sm:p-8 dark:border-white/15 dark:bg-black dark:shadow-none">
            <ContactForm />
          </div>
        </section>
      </Container>
    </div>
  );
}
