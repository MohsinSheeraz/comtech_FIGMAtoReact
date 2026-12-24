export type FormKind =
  | "contact"
  | "event_booking"
  | "event_registration"
  | "solutions_request"
  | "career_application";

export type FormValues = Record<string, string | string[]>;

export function collectFormValues(form: HTMLFormElement) {
  const formData = new FormData(form);
  const values: FormValues = {};

  for (const [name, value] of formData.entries()) {
    if (name === "website") continue;
    const text = typeof value === "string" ? value : "";

    if (name === "topics") {
      const current = values.topics;
      values.topics = Array.isArray(current) ? [...current, text] : [text];
    } else {
      values[name] = text;
    }
  }

  return {
    honeypot: String(formData.get("website") ?? ""),
    values,
  };
}
