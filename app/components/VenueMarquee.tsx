import Image from "next/image";

import { venues } from "../../content/services";
import { Marquee } from "./Marquee";

/** The venues' logos as a scrolling strip. Their notes go to the chatbot's system prompt. */
export function VenueMarquee() {
  return (
    <Marquee
      title="Consulted, taught and spoke at"
      duration="40s"
      gap="gap-14 pe-14"
      items={venues.map((v) => ({
        key: v.name,
        node: v.logo ? (
          <Image
            src={v.logo.src}
            alt={v.name}
            width={v.logo.width}
            height={v.logo.height}
            className="h-10 w-auto max-w-40 object-contain opacity-70 brightness-0 dark:invert"
          />
        ) : (
          <span className="text-lg font-semibold whitespace-nowrap text-zinc-500 dark:text-zinc-400">
            {v.name}
          </span>
        ),
      }))}
    />
  );
}
