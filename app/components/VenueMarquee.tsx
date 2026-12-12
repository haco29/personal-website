import Image from "next/image";

import { venues, type Venue } from "../../content/services";
import { Marquee } from "./Marquee";

const logoClass = "w-auto object-contain opacity-70 brightness-0 dark:invert";

function VenueLogo({ v }: { v: Venue }) {
  if (!v.logo) {
    return (
      <span className="text-lg font-semibold whitespace-nowrap text-zinc-500 dark:text-zinc-400">
        {v.name}
      </span>
    );
  }
  if (!v.showName) {
    return (
      <Image
        src={v.logo.src}
        alt={v.name}
        width={v.logo.width}
        height={v.logo.height}
        className={`h-10 max-w-40 ${logoClass}`}
      />
    );
  }
  return (
    <span className="flex items-center gap-2 text-lg font-semibold whitespace-nowrap text-zinc-500 dark:text-zinc-400">
      <Image
        src={v.logo.src}
        alt=""
        width={v.logo.width}
        height={v.logo.height}
        className={`h-7 ${logoClass}`}
      />
      {v.name}
    </span>
  );
}

/** The venues' logos as a scrolling strip. Their notes go to the chatbot's system prompt. */
export function VenueMarquee() {
  return (
    <Marquee
      title="Consulted, taught and spoke at"
      duration="40s"
      gap="gap-14 pe-14"
      items={venues.map((v) => ({
        key: v.name,
        node: v.href ? (
          <a href={v.href} target="_blank" rel="noopener noreferrer" className="block">
            <VenueLogo v={v} />
          </a>
        ) : (
          <VenueLogo v={v} />
        ),
      }))}
    />
  );
}
