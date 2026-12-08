"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  EMPTY_BOOKING,
  validateBooking,
  type BookingErrors,
  type BookingRequest,
} from "@/lib/booking";
import { Reveal } from "./Motion";

type Status = "idle" | "sending" | "sent" | "error";

const FIELDS: {
  name: keyof BookingRequest;
  label: string;
  type: string;
  autoComplete?: string;
  placeholder?: string;
  half?: boolean;
}[] = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", half: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", half: true },
  { name: "venue", label: "Event / venue", type: "text", autoComplete: "organization", half: true },
  { name: "city", label: "City", type: "text", autoComplete: "address-level2", half: true },
  { name: "date", label: "Date", type: "date", half: true },
];

export function BookingForm({ email }: { email: string }) {
  const [values, setValues] = useState<BookingRequest>(EMPTY_BOOKING);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const set = (name: keyof BookingRequest, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const blur = (name: keyof BookingRequest) => {
    const msg = validateBooking(values)[name];
    setErrors((e) => ({ ...e, [name]: values[name] ? msg : undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const found = validateBooking(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        throw new Error(json.error || "Something went wrong.");
      }
      setStatus("sent");
      setValues(EMPTY_BOOKING);
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="border-y border-line py-12 outline-none">
        <p className="meta text-accent">Request received</p>
        <p className="mt-3 max-w-[24ch] text-3xl font-bold leading-none tracking-[-0.03em] md:text-5xl">
          Thanks. You&rsquo;ll get a reply within 48 hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="meta mt-8 py-3 text-muted transition-colors duration-500 hover:text-fg"
        >
          + Send another request
        </button>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <Reveal>
      <form ref={formRef} onSubmit={submit} noValidate className="grid gap-x-4 gap-y-8 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
            <label htmlFor={`bk-${f.name}`} className="meta block text-muted">
              {f.label}
            </label>
            <input
              id={`bk-${f.name}`}
              name={f.name}
              type={f.type}
              required
              min={f.type === "date" ? today : undefined}
              autoComplete={f.autoComplete}
              value={values[f.name]}
              onChange={(e) => set(f.name, e.target.value)}
              onBlur={() => blur(f.name)}
              aria-invalid={Boolean(errors[f.name])}
              aria-describedby={errors[f.name] ? `bk-${f.name}-err` : undefined}
              className={`field ${f.type === "date" ? "font-mono text-sm uppercase [color-scheme:dark]" : ""}`}
            />
            {errors[f.name] && (
              <p id={`bk-${f.name}-err`} className="meta mt-2 text-accent">
                {errors[f.name]}
              </p>
            )}
          </div>
        ))}

        {/* Honeypot: hidden from people, tempting for bots */}
        <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label>
            Company
            <input
              tabIndex={-1}
              autoComplete="off"
              name="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </label>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="bk-message" className="meta block text-muted">
            Message
          </label>
          <textarea
            id="bk-message"
            name="message"
            required
            rows={4}
            placeholder="Set time, capacity, line-up, offer…"
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            onBlur={() => blur("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "bk-message-err" : undefined}
            className="field resize-y"
          />
          {errors.message && (
            <p id="bk-message-err" className="meta mt-2 text-accent">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
          <button
            type="submit"
            disabled={status === "sending"}
            className="meta inline-flex h-14 items-center bg-accent px-8 font-semibold text-bg transition-opacity duration-500 hover:opacity-80 disabled:opacity-50"
          >
            {status === "sending" ? "Sending…" : "Send booking request"}
          </button>
          <p className="meta text-muted">
            Or email{" "}
            <a href={`mailto:${email}`} className="link-line text-fg">
              {email}
            </a>
          </p>
        </div>

        <p role="alert" className="meta text-accent sm:col-span-2">
          {status === "error" && (
            <>
              {serverError}{" "}
              <a href={`mailto:${email}`} className="link-line">
                {email}
              </a>
            </>
          )}
        </p>
      </form>
    </Reveal>
  );
}
