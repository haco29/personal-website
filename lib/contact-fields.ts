// Field names and limits shared by the contact form (client) and the contact route (server).

// A name autofill doesn't recognise, so real visitors never fill it by accident.
export const HONEYPOT_FIELD = "hp_extra_info";

export const FIELD_MAX = { name: 100, email: 254, company: 100, message: 5000 } as const;
