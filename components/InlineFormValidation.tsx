import type { ReactNode } from "react";

export type FormFieldRule = {
  name: string;
  label: string;
  required?: boolean;
  type?: "email" | "checkbox";
};

export type FormFieldErrors = Record<string, string>;
export type FormControl =
  | HTMLInputElement
  | HTMLSelectElement
  | HTMLTextAreaElement;

const isFormControl = (
  element: Element | RadioNodeList | null,
): element is FormControl =>
  element instanceof HTMLInputElement ||
  element instanceof HTMLSelectElement ||
  element instanceof HTMLTextAreaElement;

export function getFieldError(
  control: FormControl,
  rule: FormFieldRule,
): string | undefined {
  if (rule.type === "checkbox") {
    if (!(control instanceof HTMLInputElement) || control.type !== "checkbox") {
      throw new Error(`Form field "${rule.name}" must be a checkbox.`);
    }
    if (rule.required && !control.checked) {
      return "Please acknowledge the privacy notice to continue.";
    }
    return;
  }

  const value = control.value.trim();
  if (rule.required && !value) {
    return `Please enter your ${rule.label}.`;
  }
  if (rule.type === "email" && value && control.validity.typeMismatch) {
    return "Please enter a valid email address.";
  }
}

export function validateForm(
  form: HTMLFormElement,
  rules: FormFieldRule[],
): FormFieldErrors {
  const errors: FormFieldErrors = {};
  for (const rule of rules) {
    const control = form.elements.namedItem(rule.name);
    if (!isFormControl(control)) {
      throw new Error(`Form field "${rule.name}" is missing or not a single control.`);
    }

    const message = getFieldError(control, rule);
    if (message) errors[rule.name] = message;
  }
  return errors;
}

export function updateFieldError(
  errors: FormFieldErrors,
  control: FormControl,
  rule: FormFieldRule,
): FormFieldErrors {
  const message = getFieldError(control, rule);
  if (errors[rule.name] === message) return errors;

  const next = { ...errors };
  if (message) {
    next[rule.name] = message;
  } else {
    delete next[rule.name];
  }
  return next;
}

export function InlineFieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}): ReactNode {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-[14px] leading-5 text-[#ff8585]">
      {message}
    </p>
  );
}
