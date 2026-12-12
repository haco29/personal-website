import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "./components/Container";
import { HeroBackdrop } from "./components/HeroBackdrop";
import { Section } from "./components/Section";
import { VenueMarquee } from "./components/VenueMarquee";
import { card, primaryButton, secondaryButton, textLink } from "./components/styles";
import { profile } from "../content/profile";
import { services } from "../content/services";
import harel from "./harel.jpeg";

export const metadata: Metadata = {
  title: { absolute: "Harel Coman · AI-driven development workshops and consulting" },
  description: profile.summary,
  openGraph: {
    title: "Harel Coman · AI-driven development",
    description: profile.summary,
    url: "/",
  },
};

export default function Home() {
  return (
    <div className="font-sans">
      <div className="relative overflow-hidden">
        <HeroBackdrop />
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
                {s.href ? (
                  <Link href={s.href} className={`mt-4 inline-block text-sm ${textLink}`}>
                    More about the workshop
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Who I've worked with">
          <VenueMarquee />
        </Section>

        <Section title="About me" eyebrow="Background">
          <div className={card}>
            <p className="max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              By day I&apos;m {profile.role}, where I lead front-end architecture and AI-driven
              developer experience, and train engineers to use AI coding tools well. Separately, I
              run my own practice, AIDD, teaching developers and teams to build with AI.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              I write about this on{" "}
              <a
                href={profile.devto}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                DEV.to
              </a>{" "}
              and share code on{" "}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                GitHub
              </a>
              .
            </p>
            <Link href="/about" className={`mt-4 inline-block text-base ${textLink}`}>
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
