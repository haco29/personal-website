import Image from "next/image";

import { venues } from "../../content/services";
import { testimonials, type Testimonial } from "../../content/testimonials";
import { Marquee } from "./Marquee";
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

export function TestimonialMarquee({
  title,
  showTitle = true,
}: {
  title: string;
  showTitle?: boolean;
}) {
  return (
    <Marquee
      title={title}
      showTitle={showTitle}
      items={testimonials.map((t) => ({ key: t.quote, node: <QuoteCard t={t} /> }))}
    />
  );
}
