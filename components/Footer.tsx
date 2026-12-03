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
  ["Cybersecurity", "/services/cyber-security"],
  ["Network & IT Infrastructure", "/services/network-support"],
  ["Data Center & Cloud Solutions", "/services/data-center"],
  ["IT & Managed Services", "/services/managed-it-services"],
  ["Software Development", "/services/custom-software-development"],
];
const ql: L[] = [
  ["Home", "/"],
  ["About Us", "/about-us"],
  ["Leadership", "/leadership"],
  ["Events", "/events"],
  ["Contact Us", "/contact-us"],
];
const socials = [
  {
    label: "Facebook",
    Icon: FaFacebookF,
    href: "https://www.facebook.com/Comtech Associates.Associates",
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

const Col = ({ t, items }: { t: string; items: L[] }) => (
  <>
    <div className={t === "Services" ? "lg:-ml-16" : undefined}>
      <h4 className="fh mb-5!">
        {t}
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
              src="/images/Comtech_Logo_Design/Png/Comtech_Logo_Design-05.webp"
              alt="Comtech Associates"
              width={180}
              height={56}
              className="h-auto w-[180px]"
            />
            <p className="mt-5 max-w-[420px]! text-[18px] leading-[28px]">
              Comtech Associates is a certified Cisco partner delivering
              networking, cybersecurity, data center, and managed IT solutions
              to enterprises across Pakistan. With over 10 years in operation
              and offices in Karachi, Islamabad, Lahore, and Quetta, we build
              the infrastructure businesses depend on to run.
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
                    className="p-2 rounded-full bg-[#6739DD] text-black hover:bg-[#5528C7] hover:text-white transition-colors"
                  >
                    <Icon size={15} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Col t="Quick Links" items={ql} />
          <Col t="Services" items={svc} />
          <div>
            <h4 className="fh mb-5!">
              Contact
              <i className="mt-2! mb-2!" />
            </h4>
            <div className="flex flex-row items-center gap-x-5 mb-2">
              <img src="/images/email.png" height="17px" width="20" alt="" />
              <a href="mailto:info@comtech.net.pk"> info@comtech.net.pk</a>
            </div>
            <div className="flex flex-row items-center gap-x-5 mb-4!">
              <img src="/images/Vector.png" height="17px" width="20" alt="" />
              <a href="tel:+922134404440">+92 213 4404440</a>
            </div>
            <div className="mt-2 flex flex-row items-start gap-x-5">
              <img src="/images/layer1.png" height="17px" width="20" alt="" />
              <a
                href="https://maps.app.goo.gl/uj3JGdZnYY3v2LVf9"
                target="_blank"
                rel="noopener noreferrer"
                className="-mt-2 hover:underline"
              >
                The Hive 3rd Floor, NASTP Faisal Cantonment Main shahrah e
                faisal, Karachi.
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
