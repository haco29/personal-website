// What Harel offers. Copy here is shown on the home, workshop and contact pages.

/** Google Calendar booking page. Empty hides the "Book a call" button. */
export const bookingUrl = "";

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
