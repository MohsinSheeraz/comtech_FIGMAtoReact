import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { PageGlows } from "@/components/Glow";
import { CtaPanel } from "@/components/CtaPanel";
import { ContactForm } from "@/components/Contactform";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaMapMarkerAlt } from "react-icons/fa";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/contact-us", {
    alternates: { canonical: "https://comtech.net.pk/contact-us" },
  });
}

const details = {
  email: "info@comtech.net.pk",
  phone: "+92 21 3440 4440",
  address:
    "B-12, Marine Faisal 10/A, Block-6, PECHS, Shahrah-e-Faisal, Karachi, Pakistan",
  addressHref: "https://maps.app.goo.gl/9Fgj1dndq3DPC2sP7",
};

const socials = [
  {
    label: "LinkedIn",
    Icon: FaLinkedinIn,
    href: "https://www.linkedin.com/company/comtechassociates/",
  },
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
];

/* the other offices; the Karachi store above stays the main contact address */
const offices = [
  {
    city: "Karachi",
    country: "Pakistan",
    name: "Karachi Office",
    address:
      "Office # 53/3, Sheet # 17, Khadim Ave, near Jinnah International Airport, Model Colony Block 17, Karachi, Pakistan",
  },
  {
    city: "Lahore",
    country: "Pakistan",
    name: "Lahore Office",
    address:
      "9th Floor, Tricon Corporate Center, Jail Rd, Block H 73, Gulberg, Lahore, 54660, Pakistan",
  },
  {
    city: "Islamabad",
    country: "Pakistan",
    name: "Islamabad Office",
    address:
      "Office 207, 2nd Floor, Emirates Tower, F-7 Markaz, Islamabad, Pakistan",
  },
  {
    city: "Dubai",
    country: "United Arab Emirates",
    name: "Dubai Office",
    address:
      "Al Hanaa Center, 2nd Floor, near Satwa Roundabout, Al Jafiliya, Dubai, United Arab Emirates",
  },
].map((office) => ({
  ...office,
  mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Comtech Associates, ${office.address}`)}`,
}));

const steps = [
  {
    title: "You tell us what is going on",
    text: "A security concern, a network that has outgrown itself, a migration on the horizon or a staffing gap. It does not need to be fully scoped.",
  },
  {
    title: "We ask the right questions",
    text: "We want to understand your environment, your constraints and what a solved problem looks like to you.",
  },
  {
    title: "You get a straight answer",
    text: "Sometimes that is a proposal. Sometimes it is an honest view that you need less than you think.",
  },
];

export default function Contact() {
  return (
    <main>
      <PageGlows variant="inner" />

      <section
        id="contact-form"
        className="scroll-mt-24 pb-16 pt-12 lg:pb-[90px] lg:pt-[100px]"
      >
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,754px)] lg:gap-[60px]">
          <div>
            <h1 className="text-[40px] font-medium leading-[48px] tracking-tighter md:text-[56px] md:leading-[66px] lg:text-[64px] lg:leading-[75px]">
              Talk to Our Solutions Team
            </h1>
            <p className="mt-8 max-w-[611px] text-[18px] leading-[31px] tracking-tighter lg:mt-[35px]">
              Whether you are closing a security gap, planning a data center
              migration, modernizing a network or adding engineers to your team,
              tell us what you are working on. We will connect you with the
              right specialist, not a generic ticket queue.
            </p>

            <section className="card gborder-new mt-8 p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#b79cff]">
                Enquiry Routing
              </p>
              <h2 className="mt-2 text-[24px] font-medium leading-[32px] tracking-tight text-white">
                Reach the Right Team
              </h2>
              <p className="mt-2 text-[15px] leading-6 tracking-tight text-white/75">
                Choose the route that fits your enquiry so it reaches the right
                team first.
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px] leading-6 tracking-tight text-white/85 marker:text-[#b79cff]">
                <li>
                  <strong className="font-semibold text-white">
                    Sales enquiries:
                  </strong>{" "}
                  new projects and technology requirements
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Technical support:
                  </strong>{" "}
                  existing customers and support requests
                </li>
              </ul>
            </section>

            <span className="bar mb-9! mt-9!" />

            <div className="space-y-[14px] text-[18px] leading-[31px] tracking-tighter">
              <p>
                <a href={`mailto:${details.email}`}>{details.email}</a>
              </p>
              <p>
                <a href="tel:+922134404440">{details.phone}</a>
              </p>
              <p className="max-w-[611px]">
                <a
                  href={details.addressHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {details.address}
                </a>
              </p>
            </div>

            <div className="mt-10 flex gap-3">
              {socials.map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full bg-[#6739DD] p-2 text-black transition-colors hover:bg-[#5528C7] hover:text-white"
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <ContactForm />
            <section
              aria-labelledby="contact-follow-heading"
              className="card gborder-new rounded-[30px] p-6 sm:p-8"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#b79cff]">
                Stay Connected
              </p>
              <h2
                id="contact-follow-heading"
                className="mt-2 text-[24px] font-medium leading-[32px] tracking-tight text-white"
              >
                Follow Comtech Associates
              </h2>
              <p className="mt-2 text-[15px] leading-6 text-white/75">
                Follow our channels for company news, events, and updates from
                our team.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {socials.map(({ label, Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-sm font-medium text-white/85 transition-colors hover:border-[#7950e2] hover:bg-[#6739DD]/15 hover:text-white"
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{label}</span>
                    <span aria-hidden="true" className="text-white/50">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
      {/* full-width office map, tinted to sit on the dark theme */}
      <section
        aria-label="Our Karachi office on the map"
        className="relative h-[60vh] min-h-[380px] max-h-[620px] w-full overflow-hidden"
      >
        <iframe
          title="Comtech Associates office, The Hive, NASTP, Karachi"
          src="https://www.google.com/maps?q=24.8600294,67.0633746&z=16&hl=en&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 size-full border-0 [filter:invert(92%)_hue-rotate(180deg)_saturate(.85)_contrast(.9)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#040404] to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#040404] to-transparent"
        />
      </section>

      <section aria-labelledby="offices-heading" className="pt-16 lg:pt-[164px]">
        <div className="wrap">
          <h2
            id="offices-heading"
            className="text-center text-[34px] font-normal leading-[1.15] tracking-tighter text-white lg:text-[48px] lg:leading-[56px]"
          >
            Our Offices
          </h2>
          <p className="mx-auto mt-4 max-w-[762px] text-center text-[16px] leading-7 tracking-tighter lg:mt-[22px] lg:text-[18px] lg:leading-[31px]">
            Teams in Karachi, Lahore, Islamabad and Dubai, so there is always
            someone close to your site.
          </p>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-[70px] xl:grid-cols-4">
            {offices.map((office) => (
              <li key={office.name} className="card gborder-new flex rounded-[30px] p-3">
                <div className="flex w-full flex-col rounded-[22px] border border-white/10 bg-[#0b0814] p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl bg-[#6739DD]/15 text-[#b79cff]">
                      <FaMapMarkerAlt size={18} aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-[12px] tracking-tight text-white/60">
                      {office.country}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[24px] font-medium leading-[30px] tracking-tight text-white">
                    {office.name}
                  </h3>
                  <address className="mt-3 flex-1 text-[15px] not-italic leading-6 tracking-tight text-white/75">
                    {office.address}
                  </address>
                  <a
                    href={office.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get directions to the ${office.name}`}
                    className="mt-6 inline-flex w-fit items-center gap-2 text-[15px] font-medium text-[#c4adff] transition-colors hover:text-white"
                  >
                    Get directions <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-8 pt-16 lg:pb-[76px] lg:pt-[164px]">
        <div className="wrap">
          <h2 className="text-center text-[34px] font-normal leading-[1.15] tracking-tighter text-white lg:text-[48px] lg:leading-[56px]">
            What Happens When You Reach Out
          </h2>
          <p className="mx-auto mt-4 max-w-[762px] text-center text-[16px] leading-7 tracking-tighter lg:mt-[22px] lg:text-[18px] lg:leading-[31px]">
            Every conversation starts with someone listening to what you are
            dealing with.
          </p>

          <div className="mt-12 grid gap-10 lg:mt-[70px] lg:grid-cols-[1fr_2px_1fr_2px_1fr] lg:gap-x-10">
            {steps.map((s, i) => (
              <div key={s.title} className="contents">
                {i > 0 && (
                  <span
                    aria-hidden
                    className="hidden w-[2px] self-stretch bg-[#6739DD] lg:block"
                  />
                )}
                <div className="text-center">
                  <h3 className="mx-auto max-w-[300px] text-[26px] font-normal leading-[34px] tracking-tighter text-white lg:text-[30px] lg:leading-[38px]">
                    {s.title}
                  </h3>
                  <p className="mx-auto mt-6 max-w-[360px] text-[16px] leading-[28px] tracking-tighter lg:text-[18px] lg:leading-[31px]">
                    {s.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel
        title="Book Time With Our Team"
        text="Pick a time and tell us what you are working on. We will listen first and recommend only what fits."
        label="Book a Call with Our Team"
        href="#contact-form"
      />
    </main>
  );
}
