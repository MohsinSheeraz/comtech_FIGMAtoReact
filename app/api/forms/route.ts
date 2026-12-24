import { NextResponse } from "next/server";
import { checkFormRateLimit } from "@/lib/form-rate-limit";
import type { FormKind } from "@/lib/form-submission";

export const runtime = "nodejs";

type FormFields = Record<string, unknown>;

type EmailSubmission = {
  subject: string;
  replyTo: string;
  text: string;
  attachments?: { filename: string; content: string }[];
};

/* Careers CV upload: PDF or Word, up to 5 MB. It travels base64-encoded inside the JSON body,
   so only this form type gets the larger body limit; every other form keeps 16 KB. */
const CV_MAX_BYTES = 5 * 1024 * 1024;
const CV_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};
const CAREER_BODY_LIMIT = Math.ceil((CV_MAX_BYTES * 4) / 3) + 32_768;

function readCv(value: unknown): { filename: string; content: string } | null {
  if (!isRecord(value)) return null;
  const { name, type, data } = value;
  if (typeof name !== "string" || typeof type !== "string" || typeof data !== "string") return null;
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (!(ext in CV_TYPES) || name.length > 180) return null;
  if (type && type !== CV_TYPES[ext]) return null;
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(data)) return null;
  const bytes = Math.floor((data.length * 3) / 4);
  if (bytes === 0 || bytes > CV_MAX_BYTES) return null;
  // keep the original extension, drop anything odd from the file name
  const safe = name.replace(/[^\w.\- ]+/g, "_").slice(0, 120);
  return { filename: safe, content: data };
}

const fail = (error: string, status = 400, headers?: HeadersInit) =>
  NextResponse.json({ ok: false, error }, { status, headers });

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function readText(
  fields: FormFields,
  name: string,
  maximum: number,
  required = false,
): string | null {
  const value = fields[name];
  if (value === undefined && !required) return "";
  if (typeof value !== "string" || value.length > maximum) return null;
  const trimmed = value.trim();
  return required && !trimmed ? null : trimmed;
}

function readTopics(fields: FormFields): string[] | null {
  const value = fields.topics;
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 10) return null;
  const topics: string[] = [];
  for (const topic of value) {
    if (typeof topic !== "string" || topic.length > 150) return null;
    if (topic.trim()) topics.push(topic.trim());
  }
  return topics;
}

function validEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function parseSubmission(
  kind: FormKind,
  fields: FormFields,
): EmailSubmission | null {
  if (kind === "contact") {
    const name = readText(fields, "fullName", 120, true);
    const email = readText(fields, "email", 254, true);
    const company = readText(fields, "company", 200, true);
    const phone = readText(fields, "phone", 40, true);
    const privacyAcknowledgement = readText(
      fields,
      "privacyAcknowledgement",
      10,
      true,
    );
    const country = readText(fields, "country", 120);
    const citySelection = readText(fields, "citySelection", 120, true);
    const otherCity = readText(
      fields,
      "otherCity",
      120,
      citySelection === "Other",
    );
    const city = readText(fields, "city", 120, true);
    const service = readText(fields, "service", 120, true);
    const message = readText(fields, "message", 4000);
    if (
      name === null ||
      email === null ||
      company === null ||
      phone === null ||
      privacyAcknowledgement !== "yes" ||
      country === null ||
      citySelection === null ||
      otherCity === null ||
      city === null ||
      city !== (citySelection === "Other" ? otherCity : citySelection) ||
      service === null ||
      message === null ||
      !validEmail(email)
    ) {
      return null;
    }

    return {
      subject: "New website contact inquiry",
      replyTo: email,
      text: [
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        "Privacy acknowledgement: Yes",
        `Country: ${country || "(not provided)"}`,
        `City: ${city}`,
        `Service: ${service}`,
        `Message: ${message || "(not provided)"}`,
      ].join("\n"),
    };
  }

  if (kind === "event_booking") {
    const name = readText(fields, "name", 120, true);
    const email = readText(fields, "email", 254, true);
    const organization = readText(fields, "org", 200);
    const role = readText(fields, "role", 120);
    const country = readText(fields, "country", 120, true);
    const phone = readText(fields, "phone", 40);
    const format = readText(fields, "format", 120);
    const when = readText(fields, "when", 300);
    const other = readText(fields, "other", 500);
    const publication = readText(fields, "publication", 300);
    const message = readText(fields, "message", 4000);
    const topics = readTopics(fields);
    if (
      name === null ||
      email === null ||
      organization === null ||
      role === null ||
      country === null ||
      phone === null ||
      format === null ||
      when === null ||
      other === null ||
      publication === null ||
      message === null ||
      topics === null ||
      !validEmail(email)
    ) {
      return null;
    }

    return {
      subject: "New event booking request",
      replyTo: email,
      text: [
        `Name: ${name}`,
        `Organization: ${organization || "(not provided)"}`,
        `Role: ${role || "(not provided)"}`,
        `Country: ${country}`,
        `Email: ${email}`,
        `Phone: ${phone || "(not provided)"}`,
        `Preferred format: ${format || "(not provided)"}`,
        `Preferred dates and time zone: ${when || "(not provided)"}`,
        `Topics: ${topics.join(", ") || "(not provided)"}`,
        `Other topic: ${other || "(not provided)"}`,
        `Publication or air date: ${publication || "(not provided)"}`,
        `Message: ${message || "(not provided)"}`,
      ].join("\n"),
    };
  }

  if (kind === "event_registration") {
    const firstName = readText(fields, "firstName", 80, true);
    const lastName = readText(fields, "lastName", 80, true);
    const email = readText(fields, "email", 254, true);
    const phone = readText(fields, "phone", 40, true);
    if (
      firstName === null ||
      lastName === null ||
      email === null ||
      phone === null ||
      !validEmail(email)
    ) {
      return null;
    }

    return {
      subject: "New ITCN Asia 2026 visitor registration",
      replyTo: email,
      text: [
        `Name: ${firstName} ${lastName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
      ].join("\n"),
    };
  }

  if (kind === "solutions_request") {
    const name = readText(fields, "name", 120, true);
    const address = readText(fields, "address", 300, true);
    const phone = readText(fields, "phone", 40, true);
    if (name === null || address === null || phone === null) return null;

    return {
      subject: "New solutions team request (home page)",
      replyTo: "",
      text: [`Name: ${name}`, `Address: ${address}`, `Phone: ${phone}`].join("\n"),
    };
  }

  if (kind === "career_application") {
    // the Careers pop-up sends only the resume file (attached below), no text fields
    return {
      subject: "New resume submitted from the Careers page",
      replyTo: "",
      text: [
        "A visitor uploaded their resume from the Careers page (\"Send Your Resume\").",
        "",
        "The resume is attached.",
      ].join("\n"),
    };
  }

  return null;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown";
  const limit = checkFormRateLimit(ip);
  if (!limit.allowed) {
    return fail(
      "Too many submissions. Please try again later.",
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const rawBody = await request.text();
  const bodyBytes = new TextEncoder().encode(rawBody).length;
  if (bodyBytes > CAREER_BODY_LIMIT) {
    return fail("The form submission is too large.", 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return fail("The form submission is not valid JSON.");
  }
  if (!isRecord(body) || !isRecord(body.fields)) {
    return fail("The form submission is incomplete.");
  }

  const kind = body.formType;
  if (
    kind !== "contact" &&
    kind !== "event_booking" &&
    kind !== "event_registration" &&
    kind !== "solutions_request" &&
    kind !== "career_application"
  ) {
    return fail("The form type is not supported.");
  }
  // only the careers form carries a file; everything else keeps the small limit
  if (kind !== "career_application" && bodyBytes > 16_384) {
    return fail("The form submission is too large.", 413);
  }

  if (typeof body.honeypot !== "string" || body.honeypot.trim()) {
    return fail("The form submission was rejected.");
  }

  const submission = parseSubmission(kind, body.fields);
  if (!submission) return fail("Please check the form details and try again.");
  if (kind === "career_application") {
    const cv = readCv(body.cv);
    if (!cv) return fail("Please upload your resume as a PDF or Word file (up to 5 MB).");
    submission.attachments = [cv];
  }
  if (
    typeof body.turnstileToken !== "string" ||
    body.turnstileToken.length > 2048 ||
    !body.turnstileToken
  ) {
    return fail("Please complete the spam-protection check and try again.");
  }

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.FORM_FROM_EMAIL?.trim();
  if (!siteKey || !secretKey) {
    return fail(
      "Online spam protection is not configured yet. Please call +92 21 3440 4440.",
      503,
    );
  }
  if (!resendApiKey || !from) {
    return fail(
      "Online form delivery is being configured. Please call +92 21 3440 4440.",
      503,
    );
  }

  let verificationResponse: Response;
  try {
    verificationResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: secretKey,
          response: body.turnstileToken,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      },
    );
  } catch (error) {
    console.error("Turnstile verification request failed:", error);
    return fail("Spam protection could not be reached. Please try again.", 502);
  }

  if (!verificationResponse.ok) {
    console.error(
      "Turnstile verification returned HTTP",
      verificationResponse.status,
    );
    return fail("Spam protection could not be reached. Please try again.", 502);
  }

  let verification: {
    success?: boolean;
    action?: string;
    hostname?: string;
  };
  try {
    verification = await verificationResponse.json();
  } catch (error) {
    console.error("Turnstile returned an invalid response:", error);
    return fail("Spam protection could not be reached. Please try again.", 502);
  }

  if (
    !verification.success ||
    verification.action !== kind ||
    (verification.hostname &&
      verification.hostname !== new URL(request.url).hostname)
  ) {
    return fail("Spam protection could not verify this submission.");
  }

  let emailResponse: Response;
  try {
    emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [process.env.FORM_TO_EMAIL?.trim() || "info@comtech.net.pk"],
        ...(submission.replyTo ? { reply_to: submission.replyTo } : {}),
        subject: submission.subject,
        text: submission.text,
        ...(submission.attachments ? { attachments: submission.attachments } : {}),
      }),
      signal: AbortSignal.timeout(submission.attachments ? 30_000 : 10_000),
    });
  } catch (error) {
    console.error("Form email delivery request failed:", error);
    return fail("We couldn't send your request. Please try again.", 502);
  }

  if (!emailResponse.ok) {
    console.error("Form email delivery returned HTTP", emailResponse.status);
    return fail("We couldn't send your request. Please try again.", 502);
  }

  return NextResponse.json({ ok: true });
}
