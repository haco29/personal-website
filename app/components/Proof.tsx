import { profile } from "../../content/profile";
import { textLink } from "./styles";
import { TestimonialMarquee } from "./TestimonialMarquee";
import { VenueMarquee } from "./VenueMarquee";

export function Proof() {
  return (
    <div className="grid gap-10">
      <VenueMarquee />

      <TestimonialMarquee />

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
