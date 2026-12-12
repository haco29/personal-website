// What Harel offers. Copy here is shown on the home, workshop and contact pages.

/** Google Calendar booking page. Empty hides the "Book a call" button. */
export const bookingUrl = "";

/**
 * Workshop topics shown after the lessons in the public outline. Their decks aren't in the
 * lessons area yet; when one moves into `lessons`, take it off this list.
 */
export const moreWorkshopTopics: readonly string[] = [
  "Never vibe-code auth",
  "Give your site an MCP server",
  "Give your app a memory",
];

export type Service = {
  name: string;
  description: string;
  /** A page with more about this service. */
  href?: string;
};

export const services: readonly Service[] = [
  {
    name: "Team workshops",
    description:
      "The AI-Driven Development workshop, run for your team: hands-on work with AI agents, from setup to code review and the full development loop.",
    href: "/workshop",
  },
  {
    name: "Talks and lectures",
    description:
      "Talks for companies, meetups and colleges on AI-driven development, the Red Queen code review pattern, and moving from vibe coding to a repeatable process.",
  },
  {
    name: "AI adoption consulting",
    description:
      "Help rolling out AI coding tools and agents in your engineering org: choosing tools, safe practices for privacy and security, and workflows for review and CI.",
  },
  {
    name: "Frontend architecture",
    description:
      "Front-end architecture, UI infrastructure, performance and accessibility, for teams building at scale.",
  },
];

export type Venue = {
  name: string;
  note: string;
  /** Logo under public/logos, drawn in one color so it fits light and dark mode. */
  logo?: { src: string; width: number; height: number };
  /** Show the name beside the logo, for a logo that isn't the venue's own (a platform icon). */
  showName?: boolean;
  /** Where the logo links to. */
  href?: string;
};

/** Places Harel has consulted for, taught or spoken at. */
export const venues: readonly Venue[] = [
  {
    name: "Cal",
    note: "Client: AI-driven development consulting for R&D",
    logo: { src: "/logos/cal.png", width: 320, height: 160 },
  },
  {
    name: "HIT, FUTURE center",
    note: "Lecturer, AI-Driven Development workshop",
    logo: { src: "/logos/hit.svg", width: 179, height: 70 },
  },
  {
    name: "Wix",
    note: "Talk: AI-Driven Development and the Red Queen code review pattern",
    logo: { src: "/logos/wix.svg", width: 166, height: 64 },
  },
  {
    name: "Dynamic Yield",
    note: "Talk: AI-Driven Development",
    logo: { src: "/logos/dynamic-yield.png", width: 300, height: 81 },
  },
  {
    name: "Tikal",
    note: "Talk: AI-Driven Development and the Red Queen code review pattern",
    logo: { src: "/logos/tikal.svg", width: 256, height: 85 },
  },
  {
    name: "TAG Video Systems",
    note: "Talk: from vibe coding to AI-driven development",
    logo: { src: "/logos/tag-video-systems.svg", width: 190, height: 113 },
  },
  {
    name: "Radiant Research Labs",
    note: "Talk: AI-Driven Development",
    logo: { src: "/logos/radiant.png", width: 209, height: 42 },
  },
  {
    name: "Soft Skills podcast",
    note: "Guest: soft skills when working with AI",
    logo: { src: "/logos/spotify.svg", width: 24, height: 24 },
    showName: true,
    href: "https://open.spotify.com/show/60mlCVFCg55t8YM1LMG83L",
  },
];
