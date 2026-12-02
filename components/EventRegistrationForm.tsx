"use client";

import { useRef, useState } from "react";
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
  "h-[56px] w-full rounded-[10px] border border-[#1a2142] bg-transparent px-5 text-[16px] tracking-normal text-white outline-none placeholder:text-white/50 focus:border-[#2ab9e8]";

const validationRules: FormFieldRule[] = [
  { name: "firstName", label: "first name", required: true },
  { name: "lastName", label: "last name", required: true },
  { name: "email", label: "email address", required: true, type: "email" },
  { name: "phone", label: "phone number", required: true },
];

export function EventRegistrationForm() {
  const [notice, setNotice] = useState("");
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const turnstileRef = useRef<TurnstileFieldHandle>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

  return (
    <section id="visitor-registration" className="wrap sec scroll-mt-8">
      <div className="mx-auto max-w-[900px]">
        <div className="mb-8 text-center">
          <p className="mb-4 text-[14px] uppercase tracking-[0.14em] text-[#2ab9e8]">
            Register as a Visitor
          </p>
          <h2 className="text-[34px] font-medium leading-[42px] tracking-tighter md:text-[46px] md:leading-[54px]">
            Join Comtech Associates and Cisco at ITCN Asia 2026
          </h2>
          <p className="mt-4 text-[16px] leading-[27px] tracking-normal text-white/75">
            Explore enterprise networking, cybersecurity, data center, and IT infrastructure solutions through live demonstrations.
          </p>
        </div>

        <form
          noValidate
          onSubmit={async (event) => {
            event.preventDefault();
            setNotice("");
            const nextErrors = validateForm(event.currentTarget, validationRules);
            setErrors(nextErrors);
            if (Object.keys(nextErrors).length > 0) return;
            if (!siteKey) {
              setNotice("Online form protection is being configured. Please contact info@comtech.net.pk to register.");
              return;
            }

            const form = event.currentTarget;
            const { honeypot, values } = collectFormValues(form);
            setSending(true);
            try {
              const turnstileToken = await turnstileRef.current?.execute();
              if (!turnstileToken) throw new Error("Spam protection is unavailable.");
              const response = await fetch("/api/forms", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  formType: "event_registration",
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
                    : "We couldn't send your registration. Please try again.",
                );
              }
              setNotice("Your visitor registration request has been sent. The team will be in touch.");
              form.reset();
            } catch (error) {
              setNotice(
                error instanceof Error
                  ? error.message
                  : "We couldn't send your registration. Please try again.",
              );
            } finally {
              setSending(false);
            }
          }}
          className="rounded-[30px] border border-white/10 p-6 sm:p-10"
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
            action="event_registration"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="visitor-firstName" className="block text-[14px] text-white/70">
                First name
              </label>
              <input
                id="visitor-firstName"
                className={`${field} mt-2`}
                name="firstName"
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={errors.firstName ? "visitor-firstName-error" : undefined}
                onChange={(event) => {
                  const control = event.currentTarget;
                  setErrors((current) => updateFieldError(current, control, validationRules[0]));
                }}
                required
              />
              <InlineFieldError id="visitor-firstName-error" message={errors.firstName} />
            </div>
            <div>
              <label htmlFor="visitor-lastName" className="block text-[14px] text-white/70">
                Last name
              </label>
              <input
                id="visitor-lastName"
                className={`${field} mt-2`}
                name="lastName"
                aria-invalid={Boolean(errors.lastName)}
                aria-describedby={errors.lastName ? "visitor-lastName-error" : undefined}
                onChange={(event) => {
                  const control = event.currentTarget;
                  setErrors((current) => updateFieldError(current, control, validationRules[1]));
                }}
                required
              />
              <InlineFieldError id="visitor-lastName-error" message={errors.lastName} />
            </div>
            <div>
              <label htmlFor="visitor-email" className="block text-[14px] text-white/70">
                Company email
              </label>
              <input
                id="visitor-email"
                className={`${field} mt-2`}
                type="email"
                name="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "visitor-email-error" : undefined}
                onChange={(event) => {
                  const control = event.currentTarget;
                  setErrors((current) => updateFieldError(current, control, validationRules[2]));
                }}
                required
              />
              <InlineFieldError id="visitor-email-error" message={errors.email} />
            </div>
            <div>
              <label htmlFor="visitor-phone" className="block text-[14px] text-white/70">
                Phone number
              </label>
              <input
                id="visitor-phone"
                className={`${field} mt-2`}
                type="tel"
                name="phone"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "visitor-phone-error" : undefined}
                onChange={(event) => {
                  const control = event.currentTarget;
                  setErrors((current) => updateFieldError(current, control, validationRules[3]));
                }}
                required
              />
              <InlineFieldError id="visitor-phone-error" message={errors.phone} />
            </div>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <div className="flex flex-col items-start">
              <button type="submit" className="btn p cursor-pointer" disabled={sending}>
                {sending ? "Sending..." : "Visitor Registration"}
              </button>
              <FormPrivacyNotice />
            </div>
            {notice && (
              <p role="status" className="text-[14px] leading-6 text-white/70">
                {notice}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
