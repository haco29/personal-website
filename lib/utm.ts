export const UTM_MAX_LENGTH = 200;

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type Utm = Partial<Record<UtmKey, string>>;

// Keeps the UTM parameters of the page a visitor landed on, so a lead who
// arrives from an ad and then browses to the form still carries them.
const STORAGE_KEY = "utm";

function fromSearch(search: string): Utm {
  const params = new URLSearchParams(search);
  const utm: Utm = {};
  for (const key of UTM_KEYS) {
    // Tidied to what the server accepts, so tracking data never blocks a lead.
    const value = params
      .get(key)
      ?.replace(/[\r\n]+/g, " ")
      .trim()
      .slice(0, UTM_MAX_LENGTH);
    if (value) utm[key] = value;
  }
  return utm;
}

function stored(): Utm | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Utm) : null;
  } catch {
    return null;
  }
}

/** Saves the URL's UTM parameters, unless earlier ones are already saved. */
export function captureUtm(search: string) {
  const utm = fromSearch(search);
  if (Object.keys(utm).length === 0 || stored()) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(utm));
  } catch {
    // Storage can be unavailable (private mode); the current URL is the fallback.
  }
}

/** The saved UTM parameters, or the current URL's. */
export function readUtm(search: string): Utm {
  return stored() ?? fromSearch(search);
}
