import { profile } from "../../content/profile";
import { venues } from "../../content/services";
import { testimonials as allTestimonials, type Testimonial } from "../../content/testimonials";

const cardClass =
  "rounded-3xl border border-black/10 bg-white p-6 shadow-sm shadow-black/5 dark:border-white/15 dark:bg-black dark:shadow-none";

const linkClass = "font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50";

export function Proof({
  testimonials = allTestimonials,
}: {
  testimonials?: readonly Testimonial[];
}) {
  const linkTo = (label: string) => profile.links.find((l) => l.label === label)?.href ?? "";

  return (
    <div className="grid gap-6">
      {testimonials.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className={cardClass}>
              <blockquote className="text-base leading-7 text-zinc-800 dark:text-zinc-200">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
                <span className="font-medium text-zinc-950 dark:text-zinc-50">
                  {t.href ? (
                    <a href={t.href} className="underline underline-offset-4">
                      {t.name}
                    </a>
                  ) : (
                    t.name
                  )}
                </span>
                , {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : null}

      <div className={cardClass}>
        <h3
          id="taught-and-spoke-at"
          className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
        >
          Taught and spoke at
        </h3>
        <ul aria-labelledby="taught-and-spoke-at" className="mt-4 grid gap-3 sm:grid-cols-2">
          {venues.map((v) => (
            <li key={v.name} className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-950 dark:text-zinc-50">{v.name}</span>
              <br />
              {v.note}
            </li>
          ))}
        </ul>
      </div>

      <p className="text-base text-zinc-600 dark:text-zinc-400">
        I write about this on{" "}
        <a href={linkTo("DEV.to")} target="_blank" rel="noopener noreferrer" className={linkClass}>
          DEV.to
        </a>{" "}
        and share code on{" "}
        <a href={linkTo("GitHub")} target="_blank" rel="noopener noreferrer" className={linkClass}>
          GitHub
        </a>
        .
      </p>
    </div>
  );
}
