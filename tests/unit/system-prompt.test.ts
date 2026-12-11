import { buildSystemPrompt } from "../../lib/system-prompt";

describe("buildSystemPrompt", () => {
  it("tells the chatbot what Harel offers and how to reach him", () => {
    const prompt = buildSystemPrompt();

    for (const text of [
      "Team workshops",
      "Talks and lectures",
      "AI adoption consulting",
      "Frontend architecture",
      "Wix",
      "https://harelcoman.dev/contact",
      "https://harelcoman.dev/workshop",
    ]) {
      expect(prompt).toContain(text);
    }
  });
});
