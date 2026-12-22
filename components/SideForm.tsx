"use client";

import { useState } from "react";
import {
  InlineFieldError,
  type FormFieldErrors,
  type FormFieldRule,
  updateFieldError,
  validateForm,
} from "@/components/InlineFormValidation";

const field =
  "w-full border-0 border-b border-white/15 bg-transparent py-4 text-[16px] tracking-normal text-white outline-none placeholder:text-white/40 focus:border-[var(--p-500)]";

const validationRules: FormFieldRule[] = [
  { name: "email", label: "email address", type: "email" },
];

export function SideForm() {
  const [errors, setErrors] = useState<FormFieldErrors>({});

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setErrors(validateForm(e.currentTarget, validationRules));
      }}
      className="rounded-[30px] border border-white/10 bg-[#080808] px-8 py-8"
    >
      <input className={field} type="text" name="name" placeholder="Name" aria-label="Name" />
      <input className={field} type="tel" name="phone" placeholder="Phone" aria-label="Phone" />
      <input
        className={field}
        type="email"
        name="email"
        placeholder="Email"
        aria-label="Email"
        aria-invalid={Boolean(errors.email)}
        aria-describedby={errors.email ? "side-email-error" : undefined}
        onChange={(event) => {
          const control = event.currentTarget;
          setErrors((current) => updateFieldError(current, control, validationRules[0]));
        }}
      />
      <InlineFieldError id="side-email-error" message={errors.email} />
      <textarea className={`${field} h-32 resize-none`} name="message" placeholder="Your message" aria-label="Your message" />
      <button type="submit" className="cursor-pointer px-9! py-2! btn p mt-6 text-[16px]! font-medium!">
        Submit
      </button>
    </form>
  );
}
