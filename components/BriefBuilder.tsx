"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { PUZZLE_COLORS, puzzleOverlap } from "@/lib/puzzle";
import { submitEnquiry } from "@/lib/enquiry";
import { COMPANY, mailtoHref, whatsappHref } from "@/lib/site";
import { trackBriefStep, trackLead } from "@/lib/track";

const stepColors = [PUZZLE_COLORS.coral, PUZZLE_COLORS.flame, PUZZLE_COLORS.orange, PUZZLE_COLORS.peri];

const eventTypes = [
  "Mall Roadshow / Concourse Activation",
  "Mass Walkathon / Sports Event",
  "PR / Product Launch",
  "Corporate Conference / Brand Experience",
  "Exhibition / Trade Show Booth",
  "Carnival / Outdoor Event",
  "Private Dinner",
  "On-Ground Coordination Support",
  "Not sure yet — just exploring",
];

const scales = ["Under 50 pax", "50–200 pax", "200–1,000 pax", "1,000–5,000 pax", "5,000+ pax"];
const budgets = [
  "To be discussed",
  "Below RM20,000",
  "RM20,000–RM50,000",
  "RM50,000–RM100,000",
  "RM100,000+",
];

type BriefState = {
  eventType: string;
  scale: string;
  timing: string;
  venue: string;
  budget: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  notes: string;
};

const empty: BriefState = {
  eventType: "",
  scale: "",
  timing: "",
  venue: "",
  budget: "",
  name: "",
  company: "",
  email: "",
  phone: "",
  notes: "",
};

export function BriefBuilder({
  initialType,
  initialNotes,
}: {
  initialType?: string;
  initialNotes?: string;
}) {
  const [step, setStep] = useState(1);
  const [copied, setCopied] = useState(false);
  const [enquiryStatus, setEnquiryStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [enquiryError, setEnquiryError] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<BriefState>({
    ...empty,
    eventType: initialType || "",
    notes: initialNotes || "",
  });

  useEffect(() => {
    if (step === 1) return;
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  const summary = useMemo(() => {
    return [
      "Jvish Event Brief",
      `Event type: ${form.eventType || "—"}`,
      `Scale: ${form.scale || "—"}`,
      `Timing: ${form.timing || "—"}`,
      `Venue / location: ${form.venue || "—"}`,
      `Budget range: ${form.budget || "—"}`,
      `Name: ${form.name || "—"}`,
      `Company: ${form.company || "—"}`,
      `Email: ${form.email || "—"}`,
      `WhatsApp: ${form.phone || "—"}`,
      form.notes ? `Notes: ${form.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }, [form]);

  function update<K extends keyof BriefState>(key: K, value: BriefState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  const canContinue =
    (step === 1 && form.eventType) ||
    (step === 2 && form.scale && form.timing) ||
    (step === 3 && form.venue && form.budget) ||
    step === 4;

  function goToStep(next: number) {
    setStep(next);
    trackBriefStep(next);
  }

  return (
    <div ref={panelRef} className="scroll-mt-24 border border-line bg-white p-6 md:p-8">
      <ol className="mb-8 flex items-start justify-center overflow-x-auto px-1 pb-2 pt-6">
        {["Event Type", "Scale & Timing", "Venue & Budget", "Contact"].map((label, index) => {
          const filled = step >= index + 1;
          const piece = 92;
          return (
            <li
              key={label}
              className="relative shrink-0 text-center"
              style={{ width: piece, marginLeft: index === 0 ? 0 : -puzzleOverlap(piece) }}
            >
              <span className="relative mx-auto block h-[92px] w-[92px]">
                <PuzzlePiece
                  color={filled ? stepColors[index] : "#ddd9d0"}
                  edges={{
                    top: index % 2 === 0 ? "tab" : "blank",
                    right: index === 3 ? "flat" : "tab",
                    bottom: index % 2 === 0 ? "blank" : "tab",
                    left: index === 0 ? "flat" : "blank",
                  }}
                  className=""
                />
                <span className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-xl font-extrabold ${filled ? "text-ink" : "text-muted"}`}>
                  {index + 1}
                </span>
              </span>
              <span className="sr-only">{label}</span>
            </li>
          );
        })}
      </ol>
      <p className="mb-6 text-center font-editorial text-xs font-bold uppercase tracking-[0.16em] text-ink/55">
        Step {step} of 4 · {["Event Type", "Scale & Timing", "Venue & Budget", "Contact"][step - 1]}
      </p>

      {step === 1 ? (
        <fieldset className="grid gap-3">
          <legend className="mb-3 font-display text-3xl">What are we building?</legend>
          {eventTypes.map((type) => (
            <label key={type} className="flex cursor-pointer items-center gap-3 border border-line px-4 py-3">
              <input
                type="radio"
                name="eventType"
                checked={form.eventType === type}
                onChange={() => update("eventType", type)}
              />
              <span>{type}</span>
            </label>
          ))}
        </fieldset>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-5">
          <h2 className="font-display text-3xl">Scale and timing</h2>
          <label className="grid gap-2 text-sm font-semibold">
            Expected scale
            <select
              className="border border-line bg-white px-3 py-3 font-normal"
              value={form.scale}
              onChange={(event) => update("scale", event.target.value)}
            >
              <option value="">Select scale</option>
              {scales.map((scale) => (
                <option key={scale}>{scale}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Target date or window
            <input
              className="border border-line bg-white px-3 py-3 font-normal"
              value={form.timing}
              onChange={(event) => update("timing", event.target.value)}
              placeholder="e.g. March 2027, or a specific date"
            />
          </label>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="grid gap-5">
          <h2 className="font-display text-3xl">Venue, location, and budget</h2>
          <label className="grid gap-2 text-sm font-semibold">
            Venue or city
            <input
              className="border border-line bg-white px-3 py-3 font-normal"
              value={form.venue}
              onChange={(event) => update("venue", event.target.value)}
              placeholder="e.g. 1 Utama, Dataran DBKL, or nationwide"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Budget range
            <select
              className="border border-line bg-white px-3 py-3 font-normal"
              value={form.budget}
              onChange={(event) => update("budget", event.target.value)}
            >
              <option value="">Select a range</option>
              {budgets.map((budget) => (
                <option key={budget}>{budget}</option>
              ))}
            </select>
          </label>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="grid gap-5">
          <h2 className="font-display text-3xl">How should we reach you?</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">
              Name
              <input className="border border-line px-3 py-3 font-normal" value={form.name} onChange={(event) => update("name", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Company
              <input className="border border-line px-3 py-3 font-normal" value={form.company} onChange={(event) => update("company", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Email
              <input type="email" className="border border-line px-3 py-3 font-normal" value={form.email} onChange={(event) => update("email", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              WhatsApp
              <input className="border border-line px-3 py-3 font-normal" value={form.phone} onChange={(event) => update("phone", event.target.value)} />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-semibold">
            Anything else we should know
            <textarea className="min-h-28 border border-line px-3 py-3 font-normal" value={form.notes} onChange={(event) => update("notes", event.target.value)} />
          </label>
          <div className="bg-ink p-5 text-white">
            <p className="font-editorial text-xs uppercase tracking-[0.18em] text-white/50">Structured brief</p>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-6 text-white/85">{summary}</pre>
            {enquiryStatus === "success" ? (
              <p className="mt-5 font-display text-xl font-extrabold leading-snug" role="status">
                Thanks! Joey or Jinny will get back to you within 1 working day.
              </p>
            ) : (
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                className="bg-[#F6C445] px-4 py-2 font-editorial text-sm font-bold text-ink disabled:opacity-50"
                disabled={enquiryStatus === "sending"}
                onClick={async () => {
                  if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
                    setEnquiryStatus("error");
                    setEnquiryError("Please add your name, email, and WhatsApp before sending the enquiry.");
                    return;
                  }
                  setEnquiryStatus("sending");
                  setEnquiryError("");
                  try {
                    const result = await submitEnquiry({
                      name: form.name,
                      company: form.company,
                      email: form.email,
                      phone: form.phone,
                      eventType: form.eventType,
                      eventDate: form.timing,
                      estimatedGuests: form.scale,
                      budget: form.budget,
                      message: form.notes.trim() || summary,
                      honey: "",
                    });
                    if (!result.ok) {
                      setEnquiryStatus("error");
                      setEnquiryError(result.message);
                      return;
                    }
                    if (!result.ignored) {
                      trackLead(form.eventType || "enquiry", "enquiry");
                    }
                    setEnquiryStatus("success");
                  } catch {
                    setEnquiryStatus("error");
                    setEnquiryError("The enquiry could not be sent.");
                  }
                }}
              >
                {enquiryStatus === "sending" ? "Sending…" : "Send as enquiry"}
              </button>
              <button
                type="button"
                className="bg-white px-4 py-2 font-editorial text-sm font-semibold text-ink"
                onClick={async () => {
                  await navigator.clipboard.writeText(summary);
                  setCopied(true);
                }}
              >
                {copied ? "Copied" : "Copy brief"}
              </button>
              <a
                className="bg-[#128C7E] px-4 py-2 font-editorial text-sm font-semibold text-white"
                href={whatsappHref(`Hi Jvish, I would like to discuss an event.\n\n${summary}`)}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackLead(form.eventType, "whatsapp")}
              >
                Send on WhatsApp
              </a>
              <a
                className="bg-white px-4 py-2 font-editorial text-sm font-bold text-ink"
                href={mailtoHref("Jvish event brief", summary)}
                onClick={() => trackLead(form.eventType, "email")}
              >
                Send by email
              </a>
            </div>
            )}
            {enquiryStatus === "error" ? (
              <div className="mt-4 border border-white/20 p-4" role="alert">
                <p className="text-sm leading-6 text-white">{enquiryError}</p>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  You can also WhatsApp Joey and Jinny directly.
                </p>
                <a
                  className="mt-3 inline-flex bg-[#128C7E] px-4 py-2 font-editorial text-sm font-semibold text-white"
                  href={whatsappHref(`Hi Jvish, I would like to discuss an event.\n\n${summary}`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp {COMPANY.whatsappDisplay}
                </a>
              </div>
            ) : null}
            <p className="mt-3 text-xs text-white/55">
              Send as enquiry emails {COMPANY.email}. WhatsApp opens {COMPANY.whatsappDisplay}. Email opens your mail app.
            </p>
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex justify-between">
        <button
          type="button"
          className="border border-line px-4 py-2 font-editorial text-sm disabled:opacity-40"
          disabled={step === 1}
          onClick={() => goToStep(Math.max(1, step - 1))}
        >
          Back
        </button>
        {step < 4 ? (
          <button
            type="button"
            className="bg-ink px-5 py-2 font-editorial text-sm font-bold text-white disabled:opacity-40"
            disabled={!canContinue}
            onClick={() => goToStep(Math.min(4, step + 1))}
          >
            Continue
          </button>
        ) : null}
      </div>
    </div>
  );
}
