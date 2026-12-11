import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

import { Container } from "../components/Container";
import { lessons } from "../../lib/lessons";

export default async function LessonsPage() {
  await auth.protect();

  return (
    <div className="font-sans">
      <Container>
        <div className="py-14 sm:py-20">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-sm font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
                AI-Driven Development workshop
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
                Lessons
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
                The slides from each lesson. Please keep them to yourself.
              </p>
            </div>
            <UserButton />
          </div>

          <ol className="mt-10 grid gap-4">
            {lessons.map((lesson) => (
              <li key={lesson.file}>
                {/* A plain link: the decks are full HTML pages, not app routes. */}
                <a
                  href={`/lessons/decks/${lesson.file}`}
                  className="flex items-start gap-5 rounded-3xl border border-black/10 bg-white p-6 shadow-sm shadow-black/5 transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none dark:border-white/15 dark:bg-black dark:shadow-none"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {lesson.number}
                  </span>
                  <span>
                    <span className="block text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {lesson.title}
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                      {lesson.summary}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </div>
  );
}
