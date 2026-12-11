import { lessons } from "../../lib/lessons";

// The workshop's lessons as a public outline. The decks themselves stay behind sign-in.
export function WorkshopTopics() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2">
      {lessons.map((lesson) => (
        <li
          key={lesson.file}
          className="flex items-start gap-4 rounded-3xl border border-black/10 bg-white p-6 shadow-sm shadow-black/5 dark:border-white/15 dark:bg-black dark:shadow-none"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
          >
            {lesson.number}
          </span>
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              {lesson.title}
            </h3>
            <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {lesson.summary}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
