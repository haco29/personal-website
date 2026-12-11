// Field names shared by the contact form (client) and the contact route (server).

// A name autofill doesn't recognise, so real visitors never fill it by accident.
export const HONEYPOT_FIELD = "hp_extra_info";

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
