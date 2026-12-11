import { profile } from "../../content/profile";
import { testimonials } from "../../content/testimonials";
import { card, textLink } from "./styles";
import { Venues } from "./Venues";

export function Proof() {
  return (
    <div className="grid gap-6">
      {testimonials.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className={card}>
              <blockquote className="text-base leading-7 text-zinc-800 dark:text-zinc-200">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
                <span className="font-medium text-zinc-950 dark:text-zinc-50">{t.name}</span>,{" "}
                {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : null}

      <Venues />

      <p className="text-base text-zinc-600 dark:text-zinc-400">
        I write about this on{" "}
        <a href={profile.devto} target="_blank" rel="noopener noreferrer" className={textLink}>
          DEV.to
        </a>{" "}
        and share code on{" "}
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={textLink}>
          GitHub
        </a>
        .
      </p>
    </div>
  );
}
