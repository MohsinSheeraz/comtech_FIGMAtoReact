"use client";

import { useRef, useState } from "react";
import Link from "next/link";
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
  "h-[61px] w-full rounded-[10px] border border-[#1a2142] bg-transparent! inset-shadow-sm! px-6 text-[16px] tracking-normal text-white outline-none placeholder:text-white/60 focus:border-[var(--p-500)] focus:ring-2 focus:ring-[var(--p-500)]/25";
const fieldLabel = "text-[14px] font-medium leading-5 text-white/80";

const services = [
  "Network & IT Infrastructure",
  "Cybersecurity",
  "Data Center & Cloud Solutions",
  "IT & Managed Services",
  "Unified Communications",
  "Other",
];

const pakistanCities = [
  "Abbottabad",
  "Ahmedpur East",
  "Ali Pur",
  "Arifwala",
  "Attock",
  "Badin",
  "Bahawalnagar",
  "Bahawalpur",
  "Bannu",
  "Batkhela",
  "Bhakkar",
  "Bhalwal",
  "Bhera",
  "Burewala",
  "Chakwal",
  "Chaman",
  "Charsadda",
  "Chichawatni",
  "Chiniot",
  "Chishtian",
  "Dadu",
  "Daska",
  "Dera Ghazi Khan",
  "Dera Ismail Khan",
  "Faisalabad",
  "Ghotki",
  "Gilgit",
  "Gojra",
  "Gujar Khan",
  "Gujranwala",
  "Gujrat",
  "Gwadar",
  "Hafizabad",
  "Haripur",
  "Hasilpur",
  "Hub",
  "Hyderabad",
  "Islamabad",
  "Jacobabad",
  "Jaranwala",
  "Jhang",
  "Jhelum",
  "Kabirwala",
  "Kamalia",
  "Kamoke",
  "Karachi",
  "Kasur",
  "Khairpur",
  "Khanewal",
  "Khanpur",
  "Kharian",
  "Khushab",
  "Kohat",
  "Kot Addu",
  "Lahore",
  "Larkana",
  "Layyah",
  "Lodhran",
  "Mandi Bahauddin",
  "Mansehra",
  "Mardan",
  "Mian Channu",
  "Mianwali",
  "Mingora",
  "Mirpur (AJK)",
  "Mirpur Khas",
  "Multan",
  "Muzaffargarh",
  "Nankana Sahib",
  "Narowal",
  "Nawabshah",
  "Nowshera",
  "Okara",
  "Pakpattan",
  "Peshawar",
  "Quetta",
  "Rahim Yar Khan",
  "Rawalakot",
  "Rawalpindi",
  "Sadiqabad",
  "Sahiwal",
  "Samundri",
  "Sanghar",
  "Sargodha",
  "Shahdadkot",
  "Sheikhupura",
  "Shikarpur",
  "Sialkot",
  "Skardu",
  "Sukkur",
  "Swabi",
  "Tando Adam",
  "Tando Allahyar",
  "Taxila",
  "Toba Tek Singh",
  "Turbat",
  "Vehari",
  "Wah Cantt",
  "Zafarwal",
  "Zhob",
  "Ziarat",
];

const privacyAcknowledgementRule: FormFieldRule = {
  name: "privacyAcknowledgement",
  label: "privacy acknowledgement",
  required: true,
  type: "checkbox",
};

const fullNameRule: FormFieldRule = {
  name: "fullName",
  label: "full name",
  required: true,
};
const emailRule: FormFieldRule = {
  name: "email",
  label: "email address",
  required: true,
  type: "email",
};
const companyRule: FormFieldRule = {
  name: "company",
  label: "company name",
  required: true,
};
const phoneRule: FormFieldRule = {
  name: "phone",
  label: "phone number",
  required: true,
};
const cityRule: FormFieldRule = {
  name: "citySelection",
  label: "city",
  required: true,
};
const otherCityRule: FormFieldRule = {
  name: "otherCity",
  label: "city",
  required: true,
};
const serviceRule: FormFieldRule = {
  name: "service",
  label: "solution of interest",
  required: true,
};

const validationRules: FormFieldRule[] = [
  fullNameRule,
  emailRule,
  companyRule,
  phoneRule,
  cityRule,
  serviceRule,
  privacyAcknowledgementRule,
];

export function ContactForm() {
  const [service, setService] = useState("");
  const [city, setCity] = useState("");
  const [otherCity, setOtherCity] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const turnstileRef = useRef<TurnstileFieldHandle>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        setSent(false);
        setStatusMessage("");
        const nextErrors = validateForm(e.currentTarget, [
          ...validationRules,
          ...(city === "Other" ? [otherCityRule] : []),
        ]);
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;
        if (!siteKey) {
          setStatusMessage(
            "Online form protection is being configured. Please call +92 21 3440 4440.",
          );
          return;
        }

        const form = e.currentTarget;
        const { honeypot, values } = collectFormValues(form);
        setSending(true);
        try {
          const turnstileToken = await turnstileRef.current?.execute();
          if (!turnstileToken)
            throw new Error("Spam protection is unavailable.");
          const response = await fetch("/api/forms", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              formType: "contact",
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
          turnstileRef.current?.reset();
          setService("");
          setCity("");
          setOtherCity("");
          form.reset();
        } catch (error) {
          // a tick is single-use; a failed send needs a fresh one
          turnstileRef.current?.reset();
          setStatusMessage(
            error instanceof Error
              ? error.message
              : "We couldn't send your request. Please try again.",
          );
        } finally {
          setSending(false);
        }
      }}
      className="rounded-[40px] border border-[#1e2540] bg-transparent! p-6 sm:p-[40px]"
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
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className={fieldLabel} htmlFor="contact-fullName">
            Full Name*
          </label>
          <input
            className={field}
            type="text"
            name="fullName"
            id="contact-fullName"
            placeholder="e.g. Alex Morgan"
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? "contact-fullName-error" : undefined
            }
            onChange={(e) => {
              const control = e.currentTarget;
              setErrors((current) =>
                updateFieldError(current, control, fullNameRule),
              );
            }}
            required
          />
          <InlineFieldError
            id="contact-fullName-error"
            message={errors.fullName}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className={fieldLabel} htmlFor="contact-company">
            Company Name*
          </label>
          <input
            className={field}
            type="text"
            name="company"
            id="contact-company"
            placeholder="e.g. Acme Technologies"
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "contact-company-error" : undefined}
            onChange={(e) => {
              const control = e.currentTarget;
              setErrors((current) =>
                updateFieldError(current, control, companyRule),
              );
            }}
            required
          />
          <InlineFieldError id="contact-company-error" message={errors.company} />
        </div>
        <div className="flex flex-col gap-2">
          <label className={fieldLabel} htmlFor="contact-email">
            Business Email*
          </label>
          <input
            className={field}
            type="email"
            name="email"
            id="contact-email"
            placeholder="e.g. alex@company.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            onChange={(e) => {
              const control = e.currentTarget;
              setErrors((current) =>
                updateFieldError(current, control, emailRule),
              );
            }}
            required
          />
          <InlineFieldError id="contact-email-error" message={errors.email} />
        </div>
        <div className="flex flex-col gap-2">
          <label className={fieldLabel} htmlFor="contact-phone">
            Contact Number (with country code)*
          </label>
          <input
            className={field}
            type="tel"
            name="phone"
            id="contact-phone"
            placeholder="e.g. +92 300 1234567"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            onChange={(e) => {
              const control = e.currentTarget;
              setErrors((current) =>
                updateFieldError(current, control, phoneRule),
              );
            }}
            required
          />
          <InlineFieldError id="contact-phone-error" message={errors.phone} />
        </div>

        <div className="flex flex-col gap-2">
          <label className={fieldLabel} htmlFor="contact-city">
            City*
          </label>
          <div className="relative rounded-[10px] bg-white/[0.025] transition-colors hover:bg-white/[0.04]">
            <select
              id="contact-city"
              name="citySelection"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setOtherCity("");
                const control = e.currentTarget;
                setErrors((current) =>
                  updateFieldError(current, control, cityRule),
                );
              }}
              className={`${field} cursor-pointer appearance-none pl-12 pr-14 ${city ? "text-white" : "text-white/60"}`}
              aria-invalid={Boolean(errors.citySelection)}
              aria-describedby={
                errors.citySelection ? "contact-city-error" : undefined
              }
              required
            >
              <option value="" disabled className="bg-[#0b1230] text-white/60">
                Choose a city
              </option>
              {pakistanCities.map((item) => (
                <option
                  key={item}
                  value={item}
                  className="bg-[#0b1230] text-white"
                >
                  {item}
                </option>
              ))}
              <option value="Other" className="bg-[#0b1230] text-white">
                Other
              </option>
            </select>
            <svg
              aria-hidden
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[#b79cff]"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--p-500)]/15"
            >
              <svg
                width="14"
                height="10"
                viewBox="0 0 14 10"
                className="text-[#b79cff]"
              >
                <path
                  d="M1 1.5 7 8.5l6-7Z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
          <InlineFieldError
            id="contact-city-error"
            message={errors.citySelection}
          />
          <input
            type="hidden"
            name="city"
            value={city === "Other" ? otherCity : city}
          />
          <input type="hidden" name="country" value="Pakistan" />
        </div>

        {city === "Other" && (
          <div className="flex flex-col gap-2">
            <label className={fieldLabel} htmlFor="contact-other-city">
              Enter your city*
            </label>
            <input
              className={field}
              id="contact-other-city"
              type="text"
              value={otherCity}
              name="otherCity"
              onChange={(e) => {
                setOtherCity(e.target.value);
                const control = e.currentTarget;
                setErrors((current) =>
                  updateFieldError(current, control, otherCityRule),
                );
              }}
              placeholder="Enter your city"
              autoComplete="address-level2"
              aria-invalid={Boolean(errors.otherCity)}
              aria-describedby={
                errors.otherCity ? "contact-other-city-error" : undefined
              }
              required
            />
            <InlineFieldError
              id="contact-other-city-error"
              message={errors.otherCity}
            />
          </div>
        )}

        {/* custom chevron, native select keeps it accessible on mobile */}
        <div className="flex flex-col gap-2">
          <label className={fieldLabel} htmlFor="contact-service">
            Solution of interest (Describe your requirement)*
          </label>
          <div className="relative">
            <select
              id="contact-service"
              name="service"
              value={service}
              onChange={(e) => {
                setService(e.target.value);
                const control = e.currentTarget;
                setErrors((current) =>
                  updateFieldError(current, control, serviceRule),
                );
              }}
              className={`${field} cursor-pointer appearance-none pr-12 ${service ? "text-white" : "text-white/60"}`}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={
                errors.service ? "contact-service-error" : undefined
              }
              required
            >
              <option value="" disabled className="bg-[#0b1230] text-white/60">
                Choose a service
              </option>
              {services.map((s) => (
                <option key={s} value={s} className="bg-[#0b1230] text-white">
                  {s}
                </option>
              ))}
            </select>
            <svg
              aria-hidden
              width="14"
              height="10"
              viewBox="0 0 14 10"
              className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2"
            >
              <path
                d="M1 1.5 7 8.5l6-7Z"
                fill="#7950e2"
                stroke="#7950e2"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <InlineFieldError
            id="contact-service-error"
            message={errors.service}
          />
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <label className={fieldLabel} htmlFor="contact-message">
            Message
          </label>
          <textarea
            className={`${field} h-[187px] resize-none py-5`}
            name="message"
            id="contact-message"
            placeholder="e.g. We need help securing our business network."
          />
        </div>
      </div>

      <div className="mt-6 flex items-start gap-3">
        <input
          className="mt-1 size-4 shrink-0 cursor-pointer accent-[var(--p-500)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p-500)]"
          type="checkbox"
          name="privacyAcknowledgement"
          id="contact-privacyAcknowledgement"
          value="yes"
          aria-invalid={Boolean(errors.privacyAcknowledgement)}
          aria-describedby={
            errors.privacyAcknowledgement
              ? "contact-privacyAcknowledgement-error"
              : undefined
          }
          onChange={(e) => {
            const control = e.currentTarget;
            setErrors((current) =>
              updateFieldError(
                current,
                control,
                privacyAcknowledgementRule,
              ),
            );
          }}
          required
        />
        <div className="text-[14px] leading-6 text-white/80">
          <label
            className="font-medium text-white"
            htmlFor="contact-privacyAcknowledgement"
          >
            Privacy acknowledgement*:
          </label>{" "}
          I have read the{" "}
          <Link
            className="font-semibold text-violet-200 underline underline-offset-2 hover:text-white"
            href="/privacy-policy"
          >
            privacy notice
          </Link>{" "}
          and agree to the processing of my enquiry.
          <InlineFieldError
            id="contact-privacyAcknowledgement-error"
            message={errors.privacyAcknowledgement}
          />
        </div>
      </div>

      {siteKey && (
        <div className="mt-[30px]">
          <TurnstileField ref={turnstileRef} siteKey={siteKey} action="contact" visible />
        </div>
      )}

      <div className="mt-[30px] flex flex-wrap items-center gap-5">
        <div className="flex flex-col items-start">
          <button
            type="submit"
            className="btn p cursor-pointer"
            disabled={sending}
          >
            {sending ? "Sending..." : "Submit My Enquiry"}
          </button>
          <FormPrivacyNotice />
        </div>
        {sent && (
          <p role="status" className="text-[16px] text-white/80">
            Thanks, we&apos;ll be in touch shortly.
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
