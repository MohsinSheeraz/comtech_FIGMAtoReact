"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  InlineFieldError,
  type FormFieldErrors,
  type FormFieldRule,
  updateFieldError,
  validateForm,
} from "@/components/InlineFormValidation";
import { TurnstileField, type TurnstileFieldHandle } from "@/components/TurnstileField";
import { FormPrivacyNotice } from "@/components/FormPrivacyNotice";
import { collectFormValues } from "@/lib/form-submission";

const rules: FormFieldRule[] = [
  { name: "name", label: "name", required: true },
  { name: "address", label: "address", required: true },
  { name: "phone", label: "phone number", required: true },
];

const input =
  "h-[52px] w-full rounded-[10px] border border-white/12 bg-white/[0.03] px-4 text-[16px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-[var(--p-500)]";

const ease = [0.22, 1, 0.36, 1] as const;

export function SolutionsRequestButton({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [notice, setNotice] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const turnstileRef = useRef<TurnstileFieldHandle>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const close = () => setOpen(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    const form = event.currentTarget;
    const next = validateForm(form, rules);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    if (!siteKey) {
      setNotice("Online form protection is being configured. Please call +92 21 3440 4440.");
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
        body: JSON.stringify({ formType: "solutions_request", turnstileToken, honeypot, fields: values }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(typeof result.error === "string" ? result.error : "We couldn't send your request. Please try again.");
      }
      setDone(true);
      form.reset();
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "We couldn't send your request. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setDone(false);
          setNotice("");
          setErrors({});
          setOpen(true);
        }}
        className="btn p cursor-pointer"
      >
        {children}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="solutions-modal"
                className="fixed inset-0 z-[300] flex items-center justify-center p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <div
                  className="absolute inset-0 bg-black/70"
                  onClick={close}
                  aria-hidden="true"
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="solutions-title"
                  className="relative w-full max-w-[520px]"
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2, ease }}
                >
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="group absolute cursor-pointer -right-3 -top-3 z-10 grid size-11 place-items-center rounded-full border border-white/15 bg-[#1a1a1f] text-white shadow-lg transition-colors duration-150 hover:bg-red-600 sm:-right-5 sm:-top-5"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" className="">
                      <path d="M5 5l14 14M19 5L5 19" />
                    </svg>
                  </button>
                  <div
                    data-lenis-prevent
                    className="relative max-h-[88vh] overflow-y-auto overflow-x-hidden rounded-[20px] border border-white/10 bg-[var(--card,#0f0f14)] p-7 shadow-2xl sm:p-9"
                  >

                  {done ? (
                    <div className="relative py-6 text-center">
                      <div className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-[var(--p-500)]/20 text-[#b79cff]">
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h2 id="solutions-title" className="text-[26px] font-medium tracking-tight">Thank you!</h2>
                      <p className="mt-3 text-[16px] leading-7 text-white/70">
                        Your details are with our Solutions Team. We&rsquo;ll be in touch shortly.
                      </p>
                      <button type="button" onClick={close} className="btn p mt-7 cursor-pointer">Close</button>
                    </div>
                  ) : (
                    <form noValidate onSubmit={submit} className="relative">
                      <p className="text-[13px] uppercase tracking-[0.12em] text-[#b79cff]">Solutions Team</p>
                      <h2 id="solutions-title" className="mt-2 text-[28px] font-medium leading-9 tracking-tight">
                        Talk to our Solutions Team
                      </h2>
                      <p className="mt-2 text-[15px] leading-6 text-white/65">
                        Share your details and we&rsquo;ll get back to you.
                      </p>

                      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-0 w-0 overflow-hidden opacity-0">
                        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                      </div>
                      <TurnstileField ref={turnstileRef} siteKey={siteKey} action="solutions_request" />

                      <div className="mt-7 space-y-5">
                        {[
                          { n: "name", l: "Name", p: "Your full name", a: "name", t: "text" },
                          { n: "address", l: "Address", p: "Street, city, country", a: "street-address", t: "text" },
                          { n: "phone", l: "Phone", p: "+92 300 0000000", a: "tel", t: "tel" },
                        ].map((f, i) => (
                          <div key={f.n}>
                            <label htmlFor={`sr-${f.n}`} className="block text-[14px] text-white/70">{f.l}</label>
                            <input
                              id={`sr-${f.n}`}
                              name={f.n}
                              type={f.t}
                              autoComplete={f.a}
                              placeholder={f.p}
                              autoFocus={i === 0}
                              className={`${input} mt-2`}
                              aria-invalid={Boolean(errors[f.n])}
                              onChange={(e) => {
                                const c = e.currentTarget;
                                setErrors((cur) => updateFieldError(cur, c, rules[i]));
                              }}
                            />
                            <InlineFieldError id={`sr-${f.n}-error`} message={errors[f.n]} />
                          </div>
                        ))}
                      </div>

                      {notice && <p role="alert" className="mt-5 text-[14px] text-red-300">{notice}</p>}

                      <button type="submit" disabled={sending} className="btn p mt-7 w-full cursor-pointer justify-center disabled:cursor-not-allowed disabled:opacity-60">
                        {sending ? "Sending…" : "Submit"}
                      </button>
                      <FormPrivacyNotice />
                    </form>
                  )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
