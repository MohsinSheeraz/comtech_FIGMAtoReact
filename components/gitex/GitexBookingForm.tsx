"use client";

import { useRef, useState, type ReactNode } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import {
  InlineFieldError,
  type FormFieldErrors,
  type FormFieldRule,
  updateFieldError,
  validateForm,
} from "@/components/InlineFormValidation";
import { TurnstileField, type TurnstileFieldHandle } from "@/components/TurnstileField";
import { collectFormValues } from "@/lib/form-submission";
import { gitexBooking as d } from "@/lib/gitexData";

const rules: FormFieldRule[] = [
  { name: "name", label: "full name", required: true },
  { name: "role", label: "job title", required: true },
  { name: "org", label: "company", required: true },
  { name: "country", label: "country", required: true },
  { name: "email", label: "work email", required: true, type: "email" },
  { name: "phone", label: "phone or WhatsApp number", required: true },
];
const rule = (name: string) => rules.find((r) => r.name === name)!;

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: ReactNode;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={htmlFor} className="mb-[14px] text-[16px] font-medium leading-[24px]">
        {label}
      </label>
      <div className="mt-auto">{children}</div>
      <InlineFieldError id={`${htmlFor}-error`} message={error} />
    </div>
  );
}

/** Left column calendar + right column form of "Schedule a Meeting With Our CEO". */
export function GitexBookingForm({ aside }: { aside: ReactNode }) {
  const [day, setDay] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [slotError, setSlotError] = useState("");
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState("");
  const turnstileRef = useRef<TurnstileFieldHandle>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

  const picked = d.days.find((x) => x.day === day);
  const when = picked && time ? `${picked.weekday} ${picked.day} December 2026, ${time} Dubai time (GST, UTC+4)` : "";

  const onInput = (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const control = e.currentTarget;
    setErrors((cur) => updateFieldError(cur, control, rule(name)));
  };

  const input = (name: string, id: string, placeholder: string, type = "text") => (
    <input
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      className="gx-input"
      autoComplete={
        {
          name: "name",
          role: "organization-title",
          org: "organization",
          country: "country-name",
          email: "email",
          phone: "tel",
        }[name]
      }
      aria-invalid={Boolean(errors[name])}
      aria-describedby={errors[name] ? `${id}-error` : undefined}
      onChange={onInput(name)}
      required
    />
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSent(false);
    setStatus("");
    const next = validateForm(form, rules);
    setErrors(next);
    const missingSlot = !when;
    setSlotError(missingSlot ? "Please select a day and time in the calendar." : "");
    if (missingSlot) calendarRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (Object.keys(next).length > 0 || missingSlot) return;
    if (!siteKey) {
      setStatus(`Online booking is being configured. Please email ${d.email} or call ${d.phone}.`);
      return;
    }

    const { honeypot, values } = collectFormValues(form);
    setSending(true);
    try {
      const turnstileToken = await turnstileRef.current?.execute();
      if (!turnstileToken) throw new Error("Spam protection is unavailable.");
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "event_booking", turnstileToken, honeypot, fields: values }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          typeof result.error === "string" ? result.error : "We couldn't send your request. Please try again.",
        );
      }
      setSent(true);
      form.reset();
      setDay(null);
      setTime(null);
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "We couldn't send your request. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mt-[64px] grid gap-[43px] lg:grid-cols-[460px_minmax(0,723px)] lg:justify-between">
      {/* left column */}
      <div>
        <div ref={calendarRef} className="gx-cal px-[22px] pb-[22px] pt-[20px]" role="group" aria-labelledby="gx-cal-title">
          <h3 id="gx-cal-title" className="gx-display text-[24px] font-extrabold leading-[32px]">
            Calendar
          </h3>
          <p className="mt-[2px] text-[14px] leading-[22px]">Select a day and time. All times are shown in Dubai time.</p>
          <div className="my-[12px] h-px bg-white/45" />
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-medium">December</span>
            <span className="rounded-full border border-white/40 bg-white/20 px-[16px] py-[3px] font-mono text-[12px]">
              GST, UTC+4
            </span>
          </div>
          <div className="mt-[14px] grid grid-cols-4 gap-[8px]">
            {d.days.map((x) => (
              <button
                key={x.day}
                type="button"
                className="gx-day"
                aria-pressed={day === x.day}
                aria-label={`${x.weekday} ${x.day} December`}
                onClick={() => {
                  setDay(x.day);
                  setTime(null);
                }}
              >
                {x.day}
              </button>
            ))}
          </div>
          {day !== null && (
            <div className="mt-[12px] grid grid-cols-4 gap-[8px]" role="group" aria-label={`Times on ${day} December`}>
              {d.times.map((t) => (
                <button
                  key={t}
                  type="button"
                  className="gx-time"
                  aria-pressed={time === t}
                  onClick={() => {
                    setTime(t);
                    setSlotError("");
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
          {when && <p className="mt-[12px] text-[13px] font-medium leading-5">Selected: {when}</p>}
          {slotError && (
            <p role="alert" className="mt-[12px] rounded-md bg-[#080f28]/70 px-3 py-2 text-[14px] leading-5 text-[#ffb3b3]">
              {slotError}
            </p>
          )}
        </div>
        {aside}
      </div>

      {/* right column */}
      <form noValidate onSubmit={onSubmit} className="gx-form gx-gborder p-[24px] sm:p-[36px]">
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <input aria-hidden="true" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <TurnstileField ref={turnstileRef} siteKey={siteKey} action="event_booking" />
        <input type="hidden" name="format" value="In person at GITEX Global 2026, Dubai (executive meeting with the CEO)" />
        <input type="hidden" name="when" value={when} />

        <div className="grid gap-x-[21px] gap-y-[26px] sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Full name*" htmlFor="gx-name" error={errors.name}>
              {input("name", "gx-name", "Your full name")}
            </Field>
          </div>
          <Field label="Job title*" htmlFor="gx-role" error={errors.role}>
            {input("role", "gx-role", "Your role")}
          </Field>
          <Field label="Company*" htmlFor="gx-org" error={errors.org}>
            {input("org", "gx-org", "Organization name")}
          </Field>
          <Field label="Country*" htmlFor="gx-country" error={errors.country}>
            {input("country", "gx-country", "Your country")}
          </Field>
          <Field label="Work email*" htmlFor="gx-email" error={errors.email}>
            {input("email", "gx-email", "you@organization.com", "email")}
          </Field>
          <div className="sm:col-span-2">
            <Field label="Phone or WhatsApp* (with country code)" htmlFor="gx-phone" error={errors.phone}>
              {input("phone", "gx-phone", "Include country code", "tel")}
            </Field>
          </div>

          <fieldset className="sm:col-span-2">
            <legend className="mb-[14px] text-[16px] font-medium leading-[24px]">
              What would you like to discuss? (optional):
            </legend>
            <div className="flex flex-wrap gap-x-[18px] gap-y-[12px]">
              {d.topics.map((t) => (
                <label key={t} className="flex cursor-pointer items-center gap-[8px] text-[15px] leading-[22px]">
                  <input type="checkbox" name="topics" value={t} className="gx-radio" />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="sm:col-span-2">
            <Field label="Anything we should know? (optional)" htmlFor="gx-message">
              <textarea
                id="gx-message"
                name="message"
                placeholder="Share any context or priorities"
                className="gx-input h-[130px] resize-none py-[14px]"
              />
            </Field>
          </div>
        </div>

        <div className="mt-[28px] flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[380px] text-[14px] leading-[20px] text-white/80">
            By booking, you agree that Comtech Associates may contact you about your meeting.
          </p>
          <button type="submit" className="gx-btn gx-btn--grad h-[50px] px-[18px] text-[16px]" disabled={sending}>
            {sending ? "Sending..." : "Book a Meeting"}
            {!sending && <FiArrowUpRight aria-hidden="true" size={18} />}
          </button>
        </div>
        {sent && (
          <p role="status" className="mt-4 text-[15px] text-white/90">
            Thank you. Your meeting request has been sent to our team. We’ll confirm availability and share the meeting details by email.
          </p>
        )}
        {status && (
          <p role="alert" className="mt-4 text-[15px] text-[#ffb3b3]">
            {status}
          </p>
        )}

        <div className="mt-[28px] h-px bg-white/15" />
        <p className="mt-[28px] text-[13px] leading-[20px] text-white/80">
          To change your preferred meeting time, contact {d.email}.
        </p>
      </form>
    </div>
  );
}
