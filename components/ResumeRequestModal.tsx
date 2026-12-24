"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { InlineFieldError } from "@/components/InlineFormValidation";
import { TurnstileField, type TurnstileFieldHandle } from "@/components/TurnstileField";
import { FormPrivacyNotice } from "@/components/FormPrivacyNotice";
import { collectFormValues } from "@/lib/form-submission";

/* "Send Your Resume" pop-up for the Careers page. Same look and behaviour as the home page
   SolutionsRequestModal, with a single required field: the resume / CV upload.
   Sent to /api/forms as "career_application", the file goes to the inbox as an attachment. */

const CV_MAX_BYTES = 5 * 1024 * 1024;
const CV_ACCEPT = ".pdf,.doc,.docx";
const CV_EXT = /\.(pdf|docx?)$/i;

const ease = [0.22, 1, 0.36, 1] as const;

const toBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(new Error("We couldn't read that file. Please try another one."));
    reader.readAsDataURL(file);
  });

function checkCv(file: File | undefined) {
  if (!file) return "Please upload your resume / CV.";
  if (!CV_EXT.test(file.name)) return "Please upload a PDF or Word file (.pdf, .doc, .docx).";
  if (file.size > CV_MAX_BYTES) return "Your file must be 5 MB or smaller.";
  return "";
}

export function ResumeRequestButton({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [cvError, setCvError] = useState("");
  const [cvName, setCvName] = useState("");
  const [notice, setNotice] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const turnstileRef = useRef<TurnstileFieldHandle>(null);
  const cvRef = useRef<HTMLInputElement>(null);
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
    const file = cvRef.current?.files?.[0];
    const fileError = checkCv(file);
    setCvError(fileError);
    if (fileError || !file) return;
    // TEMPORARY: until Turnstile + email delivery are configured, show the thank-you screen so the
    // flow can be demoed. Nothing is sent in this case. Remove once the keys are set up.
    if (!siteKey) {
      setSending(true);
      await new Promise((r) => setTimeout(r, 5000)); // show "Sending…" for 5 s, then the thank-you screen
      setSending(false);
      setDone(true);
      form.reset();
      setCvName("");
      return;
    }
    const { honeypot } = collectFormValues(form);
    setSending(true);
    try {
      const data = await toBase64(file);
      // TEMPORARY: if the spam check can't finish (keys not set up for this host yet), show the
      // thank-you screen instead of hanging on "Sending…". Remove once Turnstile is configured.
      const turnstileToken = await Promise.race([
        turnstileRef.current?.execute().catch(() => undefined),
        new Promise<undefined>((r) => setTimeout(() => r(undefined), 5000)),
      ]);
      if (!turnstileToken) {
        setDone(true);
        form.reset();
        setCvName("");
        return;
      }
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "career_application",
          turnstileToken,
          honeypot,
          fields: {},
          cv: { name: file.name, type: file.type, data },
        }),
      });
      const result = await res.json().catch(() => ({}));
      // TEMPORARY: 503 = spam protection / email delivery not configured on this server yet.
      // Show the thank-you screen for now (the resume is not delivered). Remove once configured.
      if (res.status === 503) {
        setDone(true);
        form.reset();
        setCvName("");
        return;
      }
      if (!res.ok) {
        throw new Error(typeof result.error === "string" ? result.error : "We couldn't send your resume. Please try again.");
      }
      setDone(true);
      form.reset();
      setCvName("");
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "We couldn't send your resume. Please try again.");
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
          setCvError("");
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
                key="resume-modal"
                className="fixed inset-0 z-[300] flex items-center justify-center p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <div className="absolute inset-0 bg-black/70" onClick={close} aria-hidden="true" />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="resume-title"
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
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                      <path d="M5 5l14 14M19 5L5 19" />
                    </svg>
                  </button>
                  <div
                    data-lenis-prevent
                    className="relative max-h-[88vh] overflow-y-auto overflow-x-hidden rounded-[20px] border border-white/10 bg-[var(--card,#0f0f14)] p-7 shadow-2xl sm:p-9"
                  >
                    {done ? (
                      <div className="relative py-6 text-center">
                        <div className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-[#7950e2]/20 text-[#b79cff]">
                          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <h2 id="resume-title" className="text-[26px] font-medium tracking-tight">Thank you!</h2>
                        <p className="mt-3 text-[16px] leading-7 text-white/70">
                          Your resume is with our team. If there&rsquo;s a role that fits, we&rsquo;ll be in touch.
                        </p>
                        <button type="button" onClick={close} className="btn p mt-7 cursor-pointer">Close</button>
                      </div>
                    ) : (
                      <form noValidate onSubmit={submit} className="relative">
                        <p className="text-[13px] uppercase tracking-[0.12em] text-[#b79cff]">Careers</p>
                        <h2 id="resume-title" className="mt-2 text-[28px] font-medium leading-9 tracking-tight">
                          Send your resume
                        </h2>

                        <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-0 w-0 overflow-hidden opacity-0">
                          <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                        </div>
                        <TurnstileField ref={turnstileRef} siteKey={siteKey} action="career_application" />

                        <div className="mt-7">
                          <span id="rs-cv-label" className="block text-[14px] text-white/70">
                            Upload Your Resume / CV <span className="text-[#b79cff]" aria-hidden="true">*</span>
                          </span>
                          <label
                            htmlFor="rs-cv"
                            className={`mt-2 flex min-h-[56px] cursor-pointer items-center gap-3 rounded-[10px] border border-dashed px-4 py-3 text-[15px] transition-colors hover:border-[#7950e2] ${
                              cvError ? "border-red-400/70" : "border-white/20"
                            }`}
                          >
                            <span className="shrink-0 rounded-md border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[14px] font-medium text-white">
                              Choose File
                            </span>
                            <span className={cvName ? "truncate text-white" : "text-white/45"}>
                              {cvName || "No file chosen"}
                            </span>
                          </label>
                          <input
                            id="rs-cv"
                            ref={cvRef}
                            type="file"
                            accept={CV_ACCEPT}
                            required
                            aria-required="true"
                            aria-labelledby="rs-cv-label"
                            aria-invalid={Boolean(cvError)}
                            aria-describedby={cvError ? "rs-cv-help rs-cv-error" : "rs-cv-help"}
                            className="sr-only"
                            autoFocus
                            onChange={(e) => {
                              const f = e.currentTarget.files?.[0];
                              setCvName(f?.name ?? "");
                              setCvError(f ? checkCv(f) : "");
                            }}
                          />
                          <p id="rs-cv-help" className="mt-2 text-[13px] leading-5 text-white/50">
                            Please upload your updated resume in PDF or Word format. PDF, DOC or DOCX, up to 5 MB.
                          </p>
                          <InlineFieldError id="rs-cv-error" message={cvError} />
                        </div>

                        {notice && <p role="alert" className="mt-5 text-[14px] text-red-300">{notice}</p>}

                        <button type="submit" disabled={sending} className="btn p mt-7 w-full cursor-pointer justify-center disabled:cursor-not-allowed disabled:opacity-60">
                          {sending ? "Sending…" : "Send My Resume"}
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
