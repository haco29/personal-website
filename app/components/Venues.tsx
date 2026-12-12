import Image from "next/image";
import { useId } from "react";

import { venues } from "../../content/services";
import { card } from "./styles";

export function Venues() {
  const headingId = useId();

  return (
    <div className={card}>
      <h3
        id={headingId}
        className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
      >
        Consulted, taught and spoke at
      </h3>
      <ul aria-labelledby={headingId} className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {venues.map((v) => (
          <li key={v.name} className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            <div className="mb-3 flex h-10 items-center">
              {v.logo ? (
                <Image
                  src={v.logo.src}
                  alt=""
                  width={v.logo.width}
                  height={v.logo.height}
                  className="h-full w-auto max-w-40 object-contain object-left opacity-80 brightness-0 dark:invert"
                />
              ) : null}
            </div>
            <span className="font-medium text-zinc-950 dark:text-zinc-50">{v.name}</span>
            <br />
            {v.note}
          </li>
        ))}
      </ul>
    </div>
  );
}
