import { useId, type ReactNode } from "react";

/**
 * A titled row that scrolls in a loop. A hidden copy follows the list, so the loop has no
 * gap, and screen readers read each item once. It pauses on hover, and for reduced
 * motion it stands still and scrolls by hand.
 */
export function Marquee({
  title,
  items,
  duration,
  gap = "gap-4 pe-4",
  showTitle = true,
}: {
  /** Names the list; shown as a heading unless showTitle is false. */
  title: string;
  items: readonly { key: string; node: ReactNode }[];
  /** Time for one full pass; longer is slower. Defaults to `--animate-marquee` in globals.css. */
  duration?: string;
  /** Space between items, and after the last one so the loop keeps the same spacing. */
  gap?: string;
  /** False when a section heading right above already says the same. */
  showTitle?: boolean;
}) {
  const headingId = useId();
  const list = (hidden: boolean) => (
    <ul
      aria-labelledby={hidden || !showTitle ? undefined : headingId}
      aria-label={hidden || showTitle ? undefined : title}
      aria-hidden={hidden || undefined}
      inert={hidden}
      className={`flex items-center ${gap} ${hidden ? "motion-reduce:hidden" : ""}`}
    >
      {items.map((item) => (
        <li key={item.key}>{item.node}</li>
      ))}
    </ul>
  );

  return (
    // min-w-0: without it a grid cell grows to the scrolling row's full width.
    <div className="min-w-0">
      {showTitle ? (
        <h3
          id={headingId}
          className="mb-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
        >
          {title}
        </h3>
      ) : null}
      <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto">
        <div
          style={duration ? { animationDuration: duration } : undefined}
          className="animate-marquee flex w-max group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {list(false)}
          {list(true)}
        </div>
      </div>
    </div>
  );
}
