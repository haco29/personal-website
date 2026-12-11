"use client";

import { track } from "@vercel/analytics";
import { useId, useState, type FormEvent } from "react";

import { HONEYPOT_FIELD } from "../../lib/contact";
import { readUtm } from "../../lib/utm";

const EMAIL = "haco29@gmail.com";

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "mt-2 block w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none dark:border-white/15 dark:bg-black dark:text-zinc-50";
const labelClass = "block text-sm font-medium text-zinc-700 dark:text-zinc-300";

export function ContactForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, ...readUtm(window.location.search) }),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);

      setStatus("sent");
      form.reset();
      track("lead_submitted", { page: window.location.pathname });
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-company`} className={labelClass}>
          Company <span className="font-normal text-zinc-500 dark:text-zinc-400">(optional)</span>
        </label>
        <input
          id={`${id}-company`}
          name="company"
          maxLength={100}
          autoComplete="organization"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor={`${id}-message`} className={labelClass}>
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          maxLength={5000}
          rows={5}
          placeholder="Your team, what you need, and when."
          className={inputClass}
        />
      </div>

      {/* Hidden from people; bots that fill every field give themselves away. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-${HONEYPOT_FIELD}`}>Website</label>
        <input
          id={`${id}-${HONEYPOT_FIELD}`}
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-950 px-6 text-base font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          {status === "sending" ? "Sending…" : "Send"}
        </button>
        <p role="status" className="text-sm text-zinc-700 dark:text-zinc-300">
          {status === "sent" ? "Thanks, your message was sent. I'll reply by email." : null}
        </p>
      </div>

      {status === "error" ? (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          Sorry, that didn&apos;t go through. Please email me at{" "}
          <a href={`mailto:${EMAIL}`} className="font-medium underline underline-offset-4">
            {EMAIL}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
