// Only real quotes, word for word, from what people wrote publicly (posts, reviews, messages they agreed to share).
// Students, companies Harel spoke at and customers all go here.

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Set for quotes not in English, so text direction and screen readers follow it. */
  lang?: "he";
  /** A venue name from `venues` in services.ts, to show its logo on the card. */
  venue?: string;
};

export const testimonials: readonly Testimonial[] = [
  {
    // Trimmed from "...and reinforced that working effectively...".
    quote:
      "Working effectively with AI is a skill in its own right, requiring the right mindset, precision, and real know-how.",
    name: "Daniela Yashenko",
    role: "B.Sc. Computer Science graduate, AIDD course at HIT",
    venue: "HIT, FUTURE center",
  },
  {
    quote:
      "Harel did an excellent job breaking this down and providing clear, hands-on guidance on how to work with AI to get the results we actually want.",
    name: "Mordehay Motti Aronsohn",
    role: "Full Stack & Software Developer, AIDD workshop",
  },
  {
    quote: "לא איך לכתוב קוד עם AI – אלא איך לפתח נכון עם AI.",
    name: "Haim Lev Tov",
    role: "Computer Science student, AIDD course at HIT",
    lang: "he",
    venue: "HIT, FUTURE center",
  },
  {
    quote:
      "במהלך הקורס, הראל חשף אותנו למתודולוגיית עבודה עם כלי AI, כזו שרלוונטית גם לפרויקט אישי וגם לעבודה בתעשייה.",
    name: "Dor Alagem",
    role: "M.Sc. student, Machine Learning & Big Data, AIDD course at HIT",
    lang: "he",
    venue: "HIT, FUTURE center",
  },
  {
    // Trimmed before "It truly is not taken for granted!".
    quote:
      "Harel, I want to say a huge thank you for giving of your time, being there for all my questions, and explaining everything so thoroughly.",
    name: "Daniela Yashenko",
    role: "B.Sc. Computer Science graduate, AIDD course at HIT",
    venue: "HIT, FUTURE center",
  },
  {
    quote:
      "סיימתי סדנה על AI Driven Development וזה לגמרי שינה את איך שאני ניגש לפיתוח פרוייקטים היום.",
    name: "Matan Katsnelson",
    role: "SysOps Engineer, AIDD workshop at HIT",
    lang: "he",
    venue: "HIT, FUTURE center",
  },
  {
    quote: "התובנה שלי מהשבוע האחרון? כלי ה-AI הם המנוע, אבל היסודות שלנו הם ההגה.",
    name: "Dor Alagem",
    role: "M.Sc. student, Machine Learning & Big Data, AIDD course at HIT",
    lang: "he",
    venue: "HIT, FUTURE center",
  },
];
