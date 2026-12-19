import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhoneCall } from "react-icons/fi";

const assets = "https://comtech.net.pk/wp-content/uploads/2026/09";

const services = [
  { label: "CyberSecurity", href: "/services/cyber-security" },
  { label: "Networking & IT infrastructure", href: "/services/networking-it-infrastructure" },
  { label: "Data Center & Cloud Solution", href: "/services/data-center" },
  { label: "IT Services & Managed Services", href: "/services/managed-it-services" },
  { label: "Custom Software Development", href: "/services" },
];
const quick = [
  { label: "About Us", href: "/about-us" },
  { label: "Leadership", href: "/leadership" },
  { label: "Events", href: "/events" },
  { label: "Contact Us", href: "/contact-us" },
];
const social = [
  { label: "Facebook", href: "https://www.facebook.com/Comtech.Associates", Icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com/comtech_associate", Icon: FaInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/comtechassociates/", Icon: FaLinkedinIn },
];

const h4 = "text-[22px] font-semibold text-[#02c8ff]";
const link = "text-[15px] leading-7 text-white transition-colors hover:text-[#02c8ff]";

type BannerText = { eyebrow: string; title: string; text: string; button: { label: string; href: string } };

export function ItcnFooter({
  banner = true,
  bannerSrc,
  bannerText,
}: {
  banner?: boolean;
  bannerSrc?: string;
  bannerText?: BannerText;
}) {
  return (
    <footer>
      {banner && (
        <div className="relative">
      {/* full-bleed and never cropped: scales with the screen width like the live page */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={bannerSrc ?? `${assets}/365be77cd72df2ee1c413101d70afec33d19b682.jpg`}
        alt={bannerSrc ? "" : "ITCN Asia 2026 Karachi, Comtech Associates and Cisco"}
        className={`block w-full ${bannerText ? "min-h-[340px] object-cover object-right" : "h-auto"}`}
      />
      {bannerText && (
        <div className="absolute inset-x-0 top-0 flex h-full flex-col items-center justify-center px-5 pb-3 text-center">
          <p className="text-[15px] uppercase text-[#02c8ff] sm:text-[17px]">{bannerText.eyebrow}</p>
          <h2 className="mt-4 max-w-[900px] text-[30px] font-semibold leading-tight text-white sm:text-[36px] lg:text-[42px]">
            {bannerText.title}
          </h2>
          <p className="mt-5 max-w-[760px] text-[16px] leading-7 text-white/90 sm:text-[18px]">{bannerText.text}</p>
          <a
            href={bannerText.button.href}
            className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#02c8ff] px-6 py-3 text-[16px] font-medium text-[#04101c] transition-colors hover:bg-[#5fdcff]"
          >
            {bannerText.button.label}
          </a>
        </div>
      )}
        </div>
      )}
      {!bannerSrc && <div aria-hidden className="h-[6px] w-full bg-[linear-gradient(90deg,#1f6bff,#02c8ff_50%,#ff7a2f)]" />}

      <div className="mx-auto grid max-w-[1400px] gap-x-8 gap-y-12 px-8 pb-10 pt-[88px] sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.1fr]">
        <div className="max-w-[360px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${assets}/COMTECH-TAG-2-1.png`} alt="Comtech Associates" width={80} height={80} />
          <p className="mt-5 text-[15px] leading-[1.75] text-white/70">
            Comtech Associates is a certified Cisco partner providing networking, cybersecurity, data center, and managed IT solutions across Pakistan.
          </p>
          <div className="mt-5 flex gap-2.5">
            {social.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-[34px] place-items-center rounded-full border border-[#02c8ff] text-[#02c8ff] transition-colors hover:bg-[#02c8ff] hover:text-[#04101c]"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className={h4}>Services</h4>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s.label}>
                <Link href={s.href} className={link}>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={h4}>Quick Links</h4>
          <ul className="mt-4 space-y-2.5">
            {quick.map((q) => (
              <li key={q.label}>
                <Link href={q.href} className={link}>
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={h4}>Contact</h4>
          <ul className="mt-4 space-y-2.5 text-[15px] text-white">
            <li className="flex items-start gap-3">
              <FiMail className="mt-1 shrink-0 text-[#02c8ff]" />
              <a href="mailto:info@comtech.net.pk" className="hover:text-[#02c8ff]">
                info@comtech.net.pk
              </a>
            </li>
            <li className="flex items-start gap-3">
              <FiPhoneCall className="mt-1 shrink-0 text-[#02c8ff]" />
              <a href="tel:+922134404440" className="hover:text-[#02c8ff]">
                +92 213 4404440
              </a>
            </li>
            <li className="flex items-start gap-3">
              <FiMapPin className="mt-1 shrink-0 text-[#02c8ff]" />
              <span className="leading-7">The Hive 3rd Floor, NASTP Faisal Cantonment Main shahrah e faisal, Karachi.</span>
            </li>
          </ul>
        </div>
      </div>

      <p className="pb-8 pt-4 text-center text-[15px] text-white/70">© 2026 Comtech AI. All rights reserved</p>
    </footer>
  );
}
