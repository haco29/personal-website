// What Harel offers. Copy here is shown on the home, workshop and contact pages.

/** Google Calendar booking page. Empty hides the "Book a call" button. */
export const bookingUrl = "";

export type Service = {
  name: string;
  description: string;
};

export const services: readonly Service[] = [
  {
    name: "Team workshops",
    description:
      "The AI-Driven Development workshop, run for your team: hands-on work with AI agents, from setup to code review and the full development loop.",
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

export const pricingNote = "Pricing depends on the format, so we’ll work it out on a call.";

export type Venue = {
  name: string;
  note: string;
};

/** Places Harel has taught or spoken, as listed on his LinkedIn profile. */
export const venues: readonly Venue[] = [
  { name: "HIT, FUTURE center", note: "Lecturer, AI-Driven Development workshop" },
  { name: "Wix", note: "Talk: AI-Driven Development and the Red Queen code review pattern" },
  { name: "TAG Video Systems", note: "Talk: from vibe coding to AI-driven development" },
  { name: "Soft Skills podcast", note: "Guest: soft skills when working with AI" },
];
