"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  InlineFieldError,
  type FormFieldErrors,
  type FormFieldRule,
  updateFieldError,
  validateForm,
} from "@/components/InlineFormValidation";
import {
  TurnstileField,
  type TurnstileFieldHandle,
} from "@/components/TurnstileField";
import { FormPrivacyNotice } from "@/components/FormPrivacyNotice";
import { collectFormValues } from "@/lib/form-submission";

const field =
  "h-[56px] w-full rounded-[10px] border border-[#1a2142] bg-transparent px-5 text-[16px] tracking-normal text-white outline-none placeholder:text-white/50 focus:border-[var(--p-500)]";
const lab = "mb-2 block text-[14px] tracking-normal text-white/70";

const formats = ["In person in Vancouver", "Video call", "Written Q and A"];
const topics = [
  "Cisco’s AI-Era Platform, Seen From Pakistan",
  "Securing Regulated Industries",
  "From SMB Partner To Integrator",
  "The Data Center That Cannot Go Down",
  "The Network As A Business Decision",
  "Pakistan’s Place in a Global Partner Ecosystem",
];

const Field = ({
  label,
  children,
  errorId,
  error,
}: {
  label: string;
  children: ReactNode;
  errorId?: string;
  error?: string;
}) => (
  <div>
    <label className="block">
      <span className={lab}>{label}</span>
      {children}
    </label>
    {errorId && <InlineFieldError id={errorId} message={error} />}
  </div>
);

export function EventBookingForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const turnstileRef = useRef<TurnstileFieldHandle>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const validationRules: FormFieldRule[] = [
    { name: "name", label: "full name", required: true },
    { name: "email", label: "email address", required: true, type: "email" },
  ];

  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        setSent(false);
        setStatusMessage("");
        const nextErrors = validateForm(e.currentTarget, validationRules);
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;
        if (!siteKey) {
          setStatusMessage("Online form protection is being configured. Please call +92 21 3440 4440.");
          return;
        }

        const form = e.currentTarget;
        const { honeypot, values } = collectFormValues(form);
        setSending(true);
        try {
          const turnstileToken = await turnstileRef.current?.execute();
          if (!turnstileToken) throw new Error("Spam protection is unavailable.");
          const response = await fetch("/api/forms", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              formType: "event_booking",
              turnstileToken,
              honeypot,
              fields: values,
            }),
          });
          const result = await response.json().catch(() => ({}));
          if (!response.ok) {
            throw new Error(
              typeof result.error === "string"
                ? result.error
                : "We couldn't send your request. Please try again.",
            );
          }
          setSent(true);
          form.reset();
        } catch (error) {
          setStatusMessage(
            error instanceof Error
              ? error.message
              : "We couldn't send your request. Please try again.",
          );
        } finally {
          setSending(false);
        }
      }}
      className="rounded-[40px] border border-[#1e2540] p-6 sm:p-[40px]"
    >
      <div
        aria-hidden="true"
        className="absolute -left-[10000px] h-px w-px overflow-hidden"
      >
        <input
          aria-hidden="true"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <TurnstileField
        ref={turnstileRef}
        siteKey={siteKey}
        action="event_booking"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label="Full name" errorId="booking-name-error" error={errors.name}>
            <input
              id="booking-name"
              className={field}
              name="name"
              placeholder="Your full name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "booking-name-error" : undefined}
              onChange={(event) => {
                const control = event.currentTarget;
                setErrors((current) => updateFieldError(current, control, validationRules[0]));
              }}
              required
            />
          </Field>
        </div>
        <Field label="Outlet or organization">
          <input className={field} name="org" placeholder="Organization name" />
        </Field>
        <Field label="Role">
          <input className={field} name="role" placeholder="Your role" />
        </Field>
        <Field label="Email" errorId="booking-email-error" error={errors.email}>
          <input
            id="booking-email"
            className={field}
            type="email"
            name="email"
            placeholder="you@organization.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "booking-email-error" : undefined}
            onChange={(event) => {
              const control = event.currentTarget;
              setErrors((current) => updateFieldError(current, control, validationRules[1]));
            }}
            required
          />
        </Field>
        <Field label="Phone or WhatsApp">
          <input className={field} type="tel" name="phone" placeholder="Include country code" />
        </Field>

        <fieldset className="sm:col-span-2">
          <legend className={lab}>Preferred format</legend>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {formats.map((f) => (
              <label key={f} className="flex cursor-pointer items-center gap-2 text-[15px] tracking-normal">
                <input type="radio" name="format" value={f} className="size-4 accent-[var(--p-500)]" />
                {f}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <Field label="Preferred dates and time zone">
            <input className={field} name="when" placeholder="Your preferred dates, times and time zone" />
          </Field>
        </div>

        <fieldset className="sm:col-span-2">
          <legend className={lab}>Topics of interest</legend>
          <div className="grid gap-2">
            {topics.map((t) => (
              <label key={t} className="flex cursor-pointer items-center gap-3 text-[15px] tracking-normal">
                <input type="checkbox" name="topics" value={t} className="size-4 accent-[var(--p-500)]" />
                {t}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <Field label="Other">
            <input className={field} name="other" placeholder="Add your own topic" />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Publication or air date">
            <input className={field} name="publication" placeholder="Expected publication or air date" />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Message">
            <textarea
              className={`${field} h-[150px] resize-none py-4`}
              name="message"
              placeholder="Tell us more about your request"
            />
          </Field>
        </div>
      </div>

      <div className="mt-[30px] flex flex-wrap items-center gap-5">
        <div className="flex flex-col items-start">
          <button type="submit" className="btn p cursor-pointer" disabled={sending}>
            {sending ? "Sending..." : "Book an Interview"}
          </button>
          <FormPrivacyNotice />
        </div>
        {sent && (
          <p role="status" className="text-[16px] text-white/80">
            Thanks, we&apos;ll confirm a time shortly.
          </p>
        )}
        {statusMessage && (
          <p role="alert" className="text-[16px] text-white/80">
            {statusMessage}
          </p>
        )}
      </div>
    </form>
  );
}