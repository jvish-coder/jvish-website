"use client";

import { useId, useState } from "react";
import { COMPANY, whatsappHref } from "@/lib/site";
import {
  ENQUIRY_BUDGETS,
  ENQUIRY_EVENT_TYPES,
  ENQUIRY_GUEST_RANGES,
  submitEnquiry,
  type EnquiryFields,
} from "@/lib/enquiry";
import { trackLead } from "@/lib/track";

const empty: EnquiryFields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  estimatedGuests: "",
  budget: "",
  message: "",
  honey: "",
};

const fieldClass = "w-full min-w-0 max-w-full border border-line bg-white px-3 py-3 font-normal";

function FieldLabel({
  htmlFor,
  label,
  required,
}: {
  htmlFor: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label className="text-sm font-semibold" htmlFor={htmlFor}>
      {label}
      {required ? <span className="font-normal text-muted"> (required)</span> : null}
    </label>
  );
}

export function EnquiryForm({
  initialEventType,
  initialMessage,
}: {
  initialEventType?: string;
  initialMessage?: string;
}) {
  const formId = useId();
  const [fields, setFields] = useState<EnquiryFields>({
    ...empty,
    eventType: initialEventType || "",
    message: initialMessage || "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  function update<K extends keyof EnquiryFields>(key: K, value: EnquiryFields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    if (!fields.name.trim() || !fields.email.trim() || !fields.phone.trim() || !fields.message.trim()) {
      setStatus("error");
      setError("Please add your name, email, phone or WhatsApp, and a short message.");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const result = await submitEnquiry(fields);
      if (!result.ok) {
        setStatus("error");
        setError(result.message);
        return;
      }
      if (!result.ignored) {
        trackLead(fields.eventType || "enquiry", "enquiry");
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setError("The enquiry could not be sent.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-line bg-white p-6 md:p-8" role="status" aria-live="polite">
        <p className="font-display text-2xl font-extrabold leading-snug tracking-[-0.03em] md:text-3xl">
          Thanks! Joey or Jinny will get back to you within 1 working day.
        </p>
      </div>
    );
  }

  return (
    <form className="relative min-w-0 border border-line bg-white p-6 md:p-8" onSubmit={onSubmit} noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid min-w-0 gap-2">
          <FieldLabel htmlFor={`${formId}-name`} label="Name" required />
          <input
            id={`${formId}-name`}
            name="name"
            autoComplete="name"
            required
            aria-required="true"
            className={fieldClass}
            value={fields.name}
            onChange={(event) => update("name", event.target.value)}
          />
        </div>
        <div className="grid min-w-0 gap-2">
          <FieldLabel htmlFor={`${formId}-company`} label="Company" />
          <input
            id={`${formId}-company`}
            name="company"
            autoComplete="organization"
            className={fieldClass}
            value={fields.company}
            onChange={(event) => update("company", event.target.value)}
          />
        </div>
        <div className="grid min-w-0 gap-2">
          <FieldLabel htmlFor={`${formId}-email`} label="Email" required />
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            className={fieldClass}
            value={fields.email}
            onChange={(event) => update("email", event.target.value)}
          />
        </div>
        <div className="grid min-w-0 gap-2">
          <FieldLabel htmlFor={`${formId}-phone`} label="Phone / WhatsApp" required />
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-required="true"
            className={fieldClass}
            value={fields.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
        </div>
        <div className="grid min-w-0 gap-2">
          <FieldLabel htmlFor={`${formId}-type`} label="Event type" />
          <select
            id={`${formId}-type`}
            name="event_type"
            className={fieldClass}
            value={fields.eventType}
            onChange={(event) => update("eventType", event.target.value)}
          >
            <option value="">Select an event type</option>
            {ENQUIRY_EVENT_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="grid min-w-0 gap-2">
          <FieldLabel htmlFor={`${formId}-date`} label="Event date" />
          <input
            id={`${formId}-date`}
            name="event_date"
            className={fieldClass}
            placeholder="e.g. 12 March 2027"
            value={fields.eventDate}
            onChange={(event) => update("eventDate", event.target.value)}
          />
        </div>
        <div className="grid min-w-0 gap-2">
          <FieldLabel htmlFor={`${formId}-guests`} label="Estimated guests" />
          <select
            id={`${formId}-guests`}
            name="estimated_guests"
            className={fieldClass}
            value={fields.estimatedGuests}
            onChange={(event) => update("estimatedGuests", event.target.value)}
          >
            <option value="">Select a range</option>
            {ENQUIRY_GUEST_RANGES.map((range) => (
              <option key={range}>{range}</option>
            ))}
          </select>
        </div>
        <div className="grid min-w-0 gap-2">
          <FieldLabel htmlFor={`${formId}-budget`} label="Budget range" />
          <select
            id={`${formId}-budget`}
            name="budget"
            className={fieldClass}
            value={fields.budget}
            onChange={(event) => update("budget", event.target.value)}
          >
            <option value="">Select a range</option>
            {ENQUIRY_BUDGETS.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-4 grid min-w-0 gap-2">
        <FieldLabel htmlFor={`${formId}-message`} label="Message" required />
        <textarea
          id={`${formId}-message`}
          name="message"
          required
          aria-required="true"
          className={`min-h-32 ${fieldClass}`}
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
        />
      </div>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor={`${formId}-honey`}>Company website</label>
        <input
          id={`${formId}-honey`}
          name="_honey"
          tabIndex={-1}
          autoComplete="off"
          value={fields.honey}
          onChange={(event) => update("honey", event.target.value)}
        />
      </div>
      <button
        type="submit"
        className="mt-6 bg-ink px-5 py-3 font-editorial text-sm font-bold text-white disabled:opacity-50"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "error" ? (
        <div className="mt-4 border border-line bg-paper p-4" role="alert">
          <p className="text-sm leading-6 text-ink">{error}</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            You can also WhatsApp Joey and Jinny directly.
          </p>
          <a
            className="mt-3 inline-flex bg-[#128C7E] px-4 py-2 font-editorial text-sm font-semibold text-white"
            href={whatsappHref("Hi Jvish, I would like to discuss an event.")}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp {COMPANY.whatsappDisplay}
          </a>
        </div>
      ) : null}
    </form>
  );
}
