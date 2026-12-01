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
import { collectFormValues } from "@/lib/form-submission";

const field =
    // "h-[61px] w-full rounded-[10px] border border-[#1a2142] bg-[linear-gradient(180deg,#0b1230_0%,#070b1d_100%)] px-6 text-[16px] tracking-normal text-white outline-none placeholder:text-white/80 focus:border-[#7950e2]";
    "h-[61px] w-full rounded-[10px] border border-[#1a2142] bg-transparent! inset-shadow-sm! px-6 text-[16px] tracking-normal text-white outline-none placeholder:text-white/80 focus:border-[#7950e2]";




const services = [
    "Cybersecurity",
    "Networking & IT Infrastructure",
    "Data Center & Cloud Solutions",
    "IT Services & Managed IT",
    "Custom Software Development",
    "IT Resourcing",
];

const validationRules: FormFieldRule[] = [
    { name: "fullName", label: "full name", required: true },
    { name: "email", label: "email address", required: true, type: "email" },
];

export function ContactForm() {
    const [service, setService] = useState("");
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
                <div>
                    <input
                        className={field}
                        type="text"
                        name="fullName"
                        placeholder="Full Name"
                        aria-label="Full Name"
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
                <input className={field} type="text" name="company" placeholder="Company Name" aria-label="Company Name" />
                <div>
                    <input
                        className={field}
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        aria-label="Email Address"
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
                <input className={field} type="tel" name="phone" placeholder="Phone Number" aria-label="Phone Number" />

                {/* custom chevron, native select keeps it accessible on mobile */}
                <div className="relative">
                    <select
                        name="service"
                        aria-label="Service of Interest"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className={`${field} cursor-pointer appearance-none pr-12 ${service ? "text-white" : "text-white/80"}`}
                    >
                        <option value="" disabled hidden>
                            Service of Interest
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
                        <path d="M1 1.5 7 8.5l6-7Z" fill="#7950e2" stroke="#7950e2" strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                </div>

                <textarea
                    className={`${field} h-[187px] resize-none py-5 sm:col-span-2`}
                    name="message"
                    placeholder="Your Message"
                    aria-label="Your Message"
                />
            </div>

            <div className="mt-[30px] flex flex-wrap items-center gap-5">
                <button
                    type="submit"
                    className="btn p cursor-pointer"
                    disabled={sending}
                >
                    {sending ? "Sending..." : "Submit"}
                </button>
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