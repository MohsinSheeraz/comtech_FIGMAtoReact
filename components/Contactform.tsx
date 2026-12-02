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
    "h-[61px] w-full rounded-[10px] border border-[#1a2142] bg-transparent! inset-shadow-sm! px-6 text-[16px] tracking-normal text-white outline-none placeholder:text-white/60 focus:border-[#7950e2] focus:ring-2 focus:ring-[#7950e2]/25";
const fieldLabel = "text-[14px] font-medium leading-5 text-white/80";

const services = [
    "Cybersecurity",
    "Network & IT Infrastructure",
    "Data Center & Cloud Solutions",
    "IT & Managed Services",
    "Software Development",
    "IT Resourcing",
];

const validationRules: FormFieldRule[] = [
    { name: "fullName", label: "full name", required: true },
    { name: "email", label: "email address", required: true, type: "email" },
    { name: "phone", label: "phone number", required: true },
];

export function ContactForm() {
    const [service, setService] = useState("");
    const [country, setCountry] = useState("");
    const [countryName, setCountryName] = useState("");
    const [city, setCity] = useState("");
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
                const nextErrors = validateForm(e.currentTarget, validationRules);
                setErrors(nextErrors);
                if (Object.keys(nextErrors).length > 0) return;
                if (!siteKey) {
                    setStatusMessage("Online form protection is being configured. Please call +92 213 4404440.");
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
                    setService("");
                    setCountry("");
                    setCountryName("");
                    setCity("");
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
            // CommentForGradient
            // className="rounded-[40px] border border-[#1e2540] bg-[linear-gradient(180deg,#0a0d1c_0%,#05050a_100%)] p-6 sm:p-[40px]"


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
            <TurnstileField ref={turnstileRef} siteKey={siteKey} action="contact" />
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                    <label className={fieldLabel} htmlFor="contact-fullName">
                        Full name
                    </label>
                    <input
                        className={field}
                        type="text"
                        name="fullName"
                        id="contact-fullName"
                        placeholder="e.g. Alex Morgan"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? "contact-fullName-error" : undefined}
                        onChange={(e) => {
                            const control = e.currentTarget;
                            setErrors((current) => updateFieldError(current, control, validationRules[0]));
                        }}
                        required
                    />
                    <InlineFieldError id="contact-fullName-error" message={errors.fullName} />
                </div>
                <div className="flex flex-col gap-2">
                    <label className={fieldLabel} htmlFor="contact-company">
                        Company
                    </label>
                    <input
                        className={field}
                        type="text"
                        name="company"
                        id="contact-company"
                        placeholder="e.g. Acme Technologies"
                        autoComplete="organization"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className={fieldLabel} htmlFor="contact-email">
                        Work email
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
                            setErrors((current) => updateFieldError(current, control, validationRules[1]));
                        }}
                        required
                    />
                    <InlineFieldError id="contact-email-error" message={errors.email} />
                </div>
                <div className="flex flex-col gap-2">
                    <label className={fieldLabel} htmlFor="contact-phone">
                        Phone number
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
                            setErrors((current) => updateFieldError(current, control, validationRules[2]));
                        }}
                        required
                    />
                    <InlineFieldError id="contact-phone-error" message={errors.phone} />
                </div>

                <div className="flex flex-col gap-2">
                    <label className={fieldLabel} htmlFor="contact-country">
                        Country
                    </label>
                    <div className="relative">
                        <select
                            id="contact-country"
                            value={country}
                            onChange={(e) => {
                                setCountry(e.target.value);
                                setCountryName("");
                                setCity("");
                            }}
                            className={`${field} cursor-pointer appearance-none pr-12 ${country ? "text-white" : "text-white/60"}`}
                        >
                            <option value="" disabled className="bg-[#0b1230] text-white/60">
                                Choose a country
                            </option>
                            <option value="Pakistan" className="bg-[#0b1230] text-white">
                                Pakistan
                            </option>
                            <option value="Other" className="bg-[#0b1230] text-white">
                                Other country
                            </option>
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
                    <input
                        type="hidden"
                        name="country"
                        value={country === "Other" ? countryName : country}
                    />
                </div>

                {country === "Pakistan" ? (
                    <div className="flex flex-col gap-2">
                        <label className={fieldLabel} htmlFor="contact-city">
                            City
                        </label>
                        <div className="relative">
                            <select
                                id="contact-city"
                                name="city"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                className={`${field} cursor-pointer appearance-none pr-12 ${city ? "text-white" : "text-white/60"}`}
                            >
                                <option value="" disabled className="bg-[#0b1230] text-white/60">
                                    Choose a city
                                </option>
                                {["Karachi", "Lahore", "Islamabad", "Quetta", "Other (Pakistan)"].map((item) => (
                                    <option key={item} value={item} className="bg-[#0b1230] text-white">
                                        {item}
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
                    </div>
                ) : country === "Other" ? (
                    <div className="flex flex-col gap-2">
                        <label className={fieldLabel} htmlFor="contact-country-name">
                            Country name
                        </label>
                        <input
                            className={field}
                            id="contact-country-name"
                            type="text"
                            value={countryName}
                            onChange={(e) => setCountryName(e.target.value)}
                            placeholder="e.g. United Arab Emirates"
                            autoComplete="country-name"
                        />
                    </div>
                ) : null}

                {/* custom chevron, native select keeps it accessible on mobile */}
                <div className="flex flex-col gap-2">
                    <label className={fieldLabel} htmlFor="contact-service">
                        Service of interest
                    </label>
                    <div className="relative">
                        <select
                            id="contact-service"
                            name="service"
                            value={service}
                            onChange={(e) => setService(e.target.value)}
                            className={`${field} cursor-pointer appearance-none pr-12 ${service ? "text-white" : "text-white/60"}`}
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
                </div>

                <div className="flex flex-col gap-2 sm:col-span-2">
                    <label className={fieldLabel} htmlFor="contact-message">
                        How can we help?
                    </label>
                    <textarea
                        className={`${field} h-[187px] resize-none py-5`}
                        name="message"
                        id="contact-message"
                        placeholder="e.g. We need help securing our business network."
                    />
                </div>
            </div>

            <div className="mt-[30px] flex flex-wrap items-center gap-5">
                <div className="flex flex-col items-start">
                    <button
                        type="submit"
                        className="btn p cursor-pointer"
                        disabled={sending}
                    >
                        {sending ? "Sending..." : "Submit"}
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