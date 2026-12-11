// Only real quotes, word for word, with the person's OK. An empty list hides the block.

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  href?: string;
};

export const testimonials: readonly Testimonial[] = [
  {
    // From a public LinkedIn post; trimmed from "...and reinforced that working effectively...".
    quote:
      "Working effectively with AI is a skill in its own right, requiring the right mindset, precision, and real know-how.",
    name: "Daniela Yashenko",
    role: "B.Sc. Computer Science graduate, AIDD course at HIT",
  },
  {
    quote:
      "Harel did an excellent job breaking this down and providing clear, hands-on guidance on how to work with AI to get the results we actually want.",
    name: "Mordehay Motti Aronsohn",
    role: "Full Stack & Software Developer, AIDD workshop",
  },
];
