import { moreWorkshopTopics } from "../../content/services";
import { lessons } from "../../lib/lessons";
import { card } from "./styles";

const topics = [...lessons.map((lesson) => lesson.title), ...moreWorkshopTopics];

// The workshop's topics as a public outline, titles only. The decks stay behind sign-in.
export function WorkshopTopics() {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {topics.map((title, i) => (
        <li key={title} className={`flex items-center gap-4 ${card} py-4`}>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
          >
            {i + 1}
          </span>
          <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            {title}
          </h3>
        </li>
      ))}
    </ol>
  );
}
