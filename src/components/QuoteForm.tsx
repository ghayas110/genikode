"use client";

import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { BOOKING_URL, EMAIL, WHATSAPP_URL } from "@/data/site";

const services = ["Website", "Mobile app", "Business software", "Something else"];

// Starts at the real entry price (src/data/pricing.ts), so small projects feel welcome.
const budgets = [
  "Not sure yet",
  "$400 to $1,000",
  "$1,000 to $5,000",
  "$5,000 to $12,000",
  "More than $12,000",
];

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

function validate(form: FormData): Errors {
  const value = (key: string) => String(form.get(key) ?? "").trim();
  const errors: Errors = {};
  if (!value("name")) errors.name = "Please enter your name.";
  if (!value("email")) errors.email = "Please enter your email so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value("email")))
    errors.email = "That email doesn't look right. Example: you@company.com";
  if (!value("message")) errors.message = "Please add a line or two about the project.";
  return errors;
}

export default function QuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const clearError = (field: Field) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = new FormData(e.currentTarget);
    const found = validate(form);
    setErrors(found);
    const firstInvalid = (["name", "email", "message"] as const).find((f) => found[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form)),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex min-h-[26rem] flex-col items-start justify-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-6 text-2xl font-semibold tracking-tight">Thank you. Your message has been sent.</p>
        <p className="mt-3 max-w-md leading-relaxed text-body">
          It went to ghayas110@gmail.com, and the reply will come to the email you entered. Want to talk sooner? Pick a time now.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Book a free call
          </a>
          <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary">
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const describe = (field: Field) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `quote-${field}-error` : undefined,
    onChange: () => clearError(field),
  });
  const errorText = (field: Field) =>
    errors[field] && (
      <p id={`quote-${field}-error`} className="text-sm font-medium text-danger">
        {errors[field]}
      </p>
    );

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-6">
      <fieldset>
        <legend className="font-semibold">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {services.map((s, i) => (
            <label
              key={s}
              className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-edge bg-surface px-4 text-[15px] font-medium text-ink transition-colors hover:border-ink has-checked:border-brand has-checked:bg-brand has-checked:text-onbrand has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand"
            >
              <input type="radio" name="service" value={s} defaultChecked={i === 0} className="sr-only" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid content-start gap-2">
          <label htmlFor="quote-name" className="font-semibold">Your name</label>
          <input id="quote-name" name="name" type="text" autoComplete="name" required className="field" {...describe("name")} />
          {errorText("name")}
        </div>
        <div className="grid content-start gap-2">
          <label htmlFor="quote-email" className="font-semibold">Email</label>
          <input id="quote-email" name="email" type="email" inputMode="email" autoComplete="email" required className="field" {...describe("email")} />
          {errorText("email")}
        </div>
      </div>

      <div className="grid gap-2">
        <label htmlFor="quote-message" className="font-semibold">Tell us about the project</label>
        <textarea
          id="quote-message"
          name="message"
          rows={4}
          required
          placeholder="What should it do, and when do you need it?"
          className="field resize-y"
          {...describe("message")}
        />
        {errorText("message")}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid content-start gap-2">
          <label htmlFor="quote-budget" className="font-semibold">
            Budget in USD <span className="font-normal text-quiet">(optional)</span>
          </label>
          <select id="quote-budget" name="budget" defaultValue={budgets[0]} className="field">
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="grid content-start gap-2">
          <label htmlFor="quote-company" className="font-semibold">
            Company <span className="font-normal text-quiet">(optional)</span>
          </label>
          <input id="quote-company" name="company" type="text" autoComplete="organization" className="field" />
        </div>
      </div>

      {/* Spam trap: hidden from people and screen readers, filled in by bots. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input name="hp_confirm" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {status === "failed" && (
        <div role="alert" className="rounded-[10px] bg-danger-soft p-4 leading-relaxed text-ink">
          <p className="font-semibold text-danger">Your message was not sent.</p>
          <p className="mt-1">
            Nothing you typed is lost. Please try again, or reach us directly on{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link">WhatsApp</a> or at{" "}
            <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>.
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" aria-disabled={status === "sending"} className="btn btn-primary w-full aria-disabled:cursor-wait aria-disabled:opacity-80 sm:w-auto sm:min-w-52">
          {status === "sending" ? "Sending..." : "Get a free quote"}
        </button>
        <p className="text-sm text-quiet">Free, with no obligation.</p>
      </div>
    </form>
  );
}
