import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

type L = [string, string];

const svc: L[] = [
  ["Network & IT Infrastructure", "/services/networking-it-infrastructure"],
  ["Cybersecurity", "/services/cyber-security"],
  ["Data Center & Cloud Solutions", "/services/data-center"],
  ["IT & Managed Services", "/services/managed-it-services"],
  ["Licensing, Support & Turnkey Deployment", "/services/licensing-support-turnkey"],
];
const ql: L[] = [
  ["About Us", "/about-us"],
  ["Partners", "/partners"],
  ["Industries", "/industries"],
  ["Healthcare", "/industries/healthcare"],
  ["Telecommunications", "/industries/telecommunication"],
  ["Case Studies", "/case-study"],
  ["Events", "/events"],
];

// heading links keep the heading's exact look
const headLink = {
  display: "inline",
  fontSize: "inherit",
  lineHeight: "inherit",
  letterSpacing: "inherit",
} as const;
const socials = [
  {
    label: "Facebook",
    Icon: FaFacebookF,
    href: "https://www.facebook.com/Comtech.Associates",
  },
  {
    label: "Instagram",
    Icon: FaInstagram,
    href: "https://www.instagram.com/comtech_associate",
  },
  {
    label: "LinkedIn",
    Icon: FaLinkedinIn,
    href: "https://www.linkedin.com/company/comtechassociates/",
  },
  // {
  //   label: "Twitter",
  //   Icon: FaTwitter,
  //   href: "https://twitter.com/Comtech Associates.Associates",
  // },
];

const Col = ({ t, items, href }: { t: string; items: L[]; href?: string }) => (
  <>
    <div className={t === "Services" ? "lg:-ml-16" : undefined}>
      <h4 className="fh mb-5!">
        {href ? (
          <Link href={href} style={headLink}>
            {t}
          </Link>
        ) : (
          t
        )}
        <i className="mt-2! mb-2!" />
      </h4>
      {items.map(([label, href]) => (
        <Link key={label} href={href}>
          {label}
        </Link>
      ))}
    </div>
  </>
);

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-cols foot-main border-t border-white/10">
          <div className="col-span-full min-[1201px]:col-auto">
            <Image
              src="/images/comtech-logo.png"
              alt="Comtech Associates"
              width={128}
              height={128}
              className="size-[84px]"
            />
            <p className="mt-5 max-w-[420px]! text-[18px] leading-[28px]">
              Comtech Associates is an enterprise IT solutions partner delivering networking, cybersecurity, data center, managed IT and unified communications solutions through leading technology partnerships. Karachi, Pakistan.
            </p>
            <div className="mt-6">
              <h4 className="fh mb-5!">
                Follow Us
                <i className="mt-2! mb-2!" />
              </h4>
              <div className="flex gap-[9px]">
                {socials.map(({ label, Icon, href }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-2 rounded-full bg-[var(--p-600)] text-black hover:bg-[#5528C7] hover:text-white transition-colors"
                  >
                    <Icon size={15} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Col t="Quick Links" items={ql} />
          <Col t="Services" items={svc} href="/services" />
          <div>
            <h4 className="fh mb-5!">
              <Link href="/contact-us" style={headLink}>
                Contact
              </Link>
              <i className="mt-2! mb-2!" />
            </h4>
            <div className="flex flex-row items-center gap-x-5 mb-2">
              <img src="/images/email.png" height="17px" width="20" alt="" />
              <a href="mailto:info@comtech.net.pk"> info@comtech.net.pk</a>
            </div>
            <div className="flex flex-row items-center gap-x-5 mb-4!">
              <img src="/images/Vector.png" height="17px" width="20" alt="" />
              <a href="tel:+922134404440">+92 21 3440 4440</a>
            </div>
            <div className="mt-2 flex flex-row items-start gap-x-5">
              <img src="/images/layer1.png" height="17px" width="20" alt="" />
              <a
                href="https://maps.app.goo.gl/9Fgj1dndq3DPC2sP7"
                target="_blank"
                rel="noopener noreferrer"
                className="-mt-2 hover:underline"
              >
                B-12, Marine Faisal 10/A, Block-6, PECHS, Shahrah-e-Faisal, Karachi, Pakistan
              </a>
            </div>
          </div>
        </div>
        <div className="foot-bot">
          <span>© 2026 COMTECH ASSOCIATES. All rights reserved</span>
          <div className="flex flex-wrap gap-x-6">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms and Conditions</Link>
          </div>
        </div>
      </div>
      <Image
        className="foot-bg"
        src="/images/Globe_hero.webp"
        alt=""
        width={940}
        height={530}
      />
    </footer>
  );
}
