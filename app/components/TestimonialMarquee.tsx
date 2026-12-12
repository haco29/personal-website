import Image from "next/image";
import { useId } from "react";

import { venues } from "../../content/services";
import { testimonials, type Testimonial } from "../../content/testimonials";
import { card } from "./styles";

function QuoteCard({ t }: { t: Testimonial }) {
  const logo = venues.find((v) => v.name === t.venue)?.logo;

  return (
    <figure className={`${card} flex h-full w-80 flex-col justify-between gap-4 sm:w-96`}>
      <blockquote
        lang={t.lang}
        dir={t.lang === "he" ? "rtl" : undefined}
        className="text-base leading-7 text-zinc-800 dark:text-zinc-200"
      >
        “{t.quote}”
      </blockquote>
      <figcaption className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
        <span>
          <span className="block font-medium text-zinc-950 dark:text-zinc-50">{t.name}</span>
          {t.role}
        </span>
        {logo ? (
          <Image
            src={logo.src}
            alt=""
            width={logo.width}
            height={logo.height}
            className="ms-auto h-6 w-auto opacity-60 brightness-0 dark:invert"
          />
        ) : null}
      </figcaption>
    </figure>
  );
}

/** Quotes that scroll in a loop. A hidden copy follows the list, so the loop has no gap. */
export function TestimonialMarquee() {
  const headingId = useId();

  return (
    // min-w-0: without it the grid cell grows to the scrolling row's full width.
    <div className="min-w-0">
      <h3
        id={headingId}
        className="mb-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
      >
        What people wrote on LinkedIn
      </h3>
      <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto">
        <div className="animate-marquee flex w-max group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          <ul aria-labelledby={headingId} className="flex gap-4 pe-4">
            {testimonials.map((t) => (
              <li key={t.quote}>
                <QuoteCard t={t} />
              </li>
            ))}
          </ul>
          <ul aria-hidden="true" inert className="flex gap-4 pe-4 motion-reduce:hidden">
            {testimonials.map((t) => (
              <li key={t.quote}>
                <QuoteCard t={t} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
