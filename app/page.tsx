import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "./components/Container";
import { Proof } from "./components/Proof";
import { Section } from "./components/Section";
import { WorkshopTopics } from "./components/WorkshopTopics";
import { profile } from "../content/profile";
import { pricingNote, services } from "../content/services";
import harel from "./harel.jpeg";

const description =
  "Harel Coman, independent AI-for-developers consultant and lecturer. Workshops, talks and consulting for engineering teams on AI coding tools and agents.";

export const metadata: Metadata = {
  title: { absolute: "Harel Coman · AI-driven development workshops and consulting" },
  description,
  openGraph: { title: "Harel Coman · AI-driven development", description, url: "/" },
};

const primaryButton =
  "inline-flex h-12 items-center justify-center rounded-full bg-zinc-950 px-6 text-base font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200";
const secondaryButton =
  "inline-flex h-12 items-center justify-center rounded-full border border-black/10 bg-white px-6 text-base font-medium text-zinc-950 transition-colors hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none dark:border-white/15 dark:bg-black dark:text-zinc-50 dark:hover:bg-white/5";
const card =
  "rounded-3xl border border-black/10 bg-white p-6 shadow-sm shadow-black/5 dark:border-white/15 dark:bg-black dark:shadow-none";

export default function Home() {
  return (
    <div className="font-sans">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_-10%,rgba(16,185,129,0.20),transparent_50%),radial-gradient(800px_circle_at_80%_0%,rgba(34,211,238,0.18),transparent_45%)] dark:bg-[radial-gradient(900px_circle_at_20%_-10%,rgba(16,185,129,0.18),transparent_50%),radial-gradient(800px_circle_at_80%_0%,rgba(34,211,238,0.14),transparent_45%)]" />
        <Container>
          <div className="relative py-14 sm:py-20">
            <div className="flex flex-col items-center gap-10 text-center sm:flex-row sm:items-start sm:text-left">
              <div className="flex-shrink-0">
                <Image
                  src={harel}
                  alt={profile.name}
                  width={136}
                  height={136}
                  priority
                  className="h-[136px] w-[136px] rounded-full ring-1 ring-black/10 dark:ring-white/15"
                />
              </div>
              <div className="flex-1">
                <p className="text-base font-medium text-zinc-700 dark:text-zinc-300">
                  {profile.name}
                </p>
                <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  {profile.title}
                </p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
                  {profile.headline}
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                  {profile.tagline}
                </p>
                <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:items-start">
                  <Link href="/contact" className={primaryButton}>
                    Get in touch
                  </Link>
                  <Link href="/workshop" className={secondaryButton}>
                    See the workshop
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <Section title="How I can help" eyebrow="Services">
          <ul aria-label="Services" className="grid gap-4 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.name} className={card}>
                <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {s.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {s.description}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">{pricingNote}</p>
        </Section>

        <Section title="What the workshop covers" eyebrow="AI-Driven Development workshop">
          <WorkshopTopics />
          <Link
            href="/workshop"
            className="mt-6 inline-block text-base font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
          >
            More about the workshop
          </Link>
        </Section>

        <Section title="Taught and trusted" eyebrow="Proof">
          <Proof />
        </Section>

        <Section title="About me" eyebrow="Background">
          <div className={card}>
            <p className="max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              By day I&apos;m {profile.role}, where I lead front-end architecture and AI-driven
              developer experience, and train engineers to use AI coding tools well. Separately, I
              run my own practice, AIDD, teaching developers and teams to build with AI.
            </p>
            <Link
              href="/about"
              className="mt-4 inline-block text-base font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
            >
              More about me
            </Link>
          </div>
        </Section>

        <Section title="Let's talk about your team" eyebrow="Contact">
          <div className={card}>
            <p className="max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Planning a workshop, a talk, or an AI rollout? Tell me what you need.
            </p>
            <Link href="/contact" className={`${primaryButton} mt-6`}>
              Get in touch
            </Link>
          </div>
        </Section>
      </Container>
    </div>
  );
}
