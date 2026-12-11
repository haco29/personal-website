import { useId } from "react";

import { venues } from "../../content/services";

export const cardClass =
  "rounded-3xl border border-black/10 bg-white p-6 shadow-sm shadow-black/5 dark:border-white/15 dark:bg-black dark:shadow-none";

export function Venues() {
  const headingId = useId();

  return (
    <div className={cardClass}>
      <h3
        id={headingId}
        className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
      >
        Taught and spoke at
      </h3>
      <ul aria-labelledby={headingId} className="mt-4 grid gap-3 sm:grid-cols-2">
        {venues.map((v) => (
          <li key={v.name} className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            <span className="font-medium text-zinc-950 dark:text-zinc-50">{v.name}</span>
            <br />
            {v.note}
          </li>
        ))}
      </ul>
    </div>
  );
}
