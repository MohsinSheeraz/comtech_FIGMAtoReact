import Link from "next/link";

export function FormPrivacyNotice() {
  return (
    <p className="mt-2 max-w-[360px] text-[14px] leading-6 text-white/80">
      We’ll use your information to respond to your request. See our{" "}
      <Link
        href="/privacy-policy"
        className="font-semibold text-violet-200 underline underline-offset-2 hover:text-white"
      >
        Privacy Policy
      </Link>
      .
    </p>
  );
}
