"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FaPhone } from "react-icons/fa";
import { Btn } from "./Button";

type NavChild = { label: string; href: string; desc?: string };
type NavItem = { label: string; href: string; children?: NavChild[] };
export type MenuPost = { slug: string; title: string; image: string };

const nav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Network & IT Infrastructure",
        href: "/services/networking-it-infrastructure",
        desc: "Design, deployment and 24/7 monitoring for networks that can't go down.",
      },
      {
        label: "Cybersecurity",
        href: "/services/cyber-security",
        desc: "24/7 SOC monitoring, VAPT and compliance-aligned protection.",
      },
      {
        label: "Data Center & Cloud Solutions",
        href: "/services/data-center",
        desc: "Data center design, migration and hybrid cloud connectivity.",
      },
      {
        label: "IT & Managed Services",
        href: "/services/managed-it-services",
        desc: "Helpdesk, desktop support and asset lifecycle from one accountable team.",
      },
      {
        label: "Licensing, Support & Turnkey Deployment",
        href: "/services/licensing-support-turnkey",
        desc: "Licensing, warranty and turnkey deployment from one partner.",
      },
      {
        label: "Unified Communications",
        href: "/services/unified-communications",
        desc: "IP telephony, video conferencing and collaboration on Cisco, Avaya, Poly and Grandstream.",
      },
    ],
  },
  {
    label: "Partners",
    href: "/partners",
    children: [
      {
        label: "Cisco",
        href: "/partners/cisco",
        desc: "Networking, security, collaboration and data center solutions.",
      },
      {
        label: "Fortinet",
        href: "/partners/fortinet",
        desc: "FortiGate firewalls and Secure SD-WAN.",
      },
      {
        label: "Huawei",
        href: "/partners/huawei",
        desc: "Smart networking, data center and telecom connectivity.",
      },
      {
        label: "Dell",
        href: "/partners/dell",
        desc: "Servers, storage, backup and business PCs.",
      },
      {
        label: "Kaspersky",
        href: "/partners/kaspersky",
        desc: "Endpoint, EDR and industrial cybersecurity.",
      },
      {
        label: "Avaya",
        href: "/partners/avaya",
        desc: "IP telephony and contact center solutions.",
      },
      {
        label: "Broadcom",
        href: "/partners/broadcom",
        desc: "VMware Cloud Foundation private cloud.",
      },
      {
        label: "Grandstream",
        href: "/partners/grandstream",
        desc: "Wi-Fi 6, switching, routing and voice.",
      },
      {
        label: "H3C",
        href: "/partners/h3c",
        desc: "Switches, routers, servers and security.",
      },
      {
        label: "HPE",
        href: "/partners/hpe",
        desc: "ProLiant servers, Alletra storage and Aruba networking.",
      },
      {
        label: "HP Poly",
        href: "/partners/hp-poly",
        desc: "HP Poly headsets and video conferencing.",
      },
      {
        label: "D-Link",
        href: "/partners/d-link",
        desc: "Switches, Wi-Fi, IP cameras and storage.",
      },
      {
        label: "Sangfor",
        href: "/partners/sangfor",
        desc: "NGAF firewall, endpoint, HCI and cloud.",
      },
      {
        label: "TP-Link",
        href: "/partners/tp-link",
        desc: "Omada, Deco and JetStream networking.",
      },
      {
        label: "Ubiquiti",
        href: "/partners/ubiquiti",
        desc: "UniFi Wi-Fi, switching and long-range links.",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        label: "Banking & Financial Industry",
        href: "/industries/banking-and-finance",
        desc: "Uptime and compliance-first IT for banks.",
      },
      {
        label: "Healthcare",
        href: "/industries/healthcare",
        desc: "Private patient data and always-on systems.",
      },
      {
        label: "Government & Public Sector",
        href: "/industries/government-public-sector",
        desc: "IT built for accountability at scale.",
      },
      {
        label: "Education",
        href: "/industries/education",
        desc: "Campus-wide connectivity for schools and universities.",
      },
      {
        label: "Telecommunications",
        href: "/industries/telecommunication",
        desc: "The backbone behind every connection.",
      },
      {
        label: "Enterprise",
        href: "/industries/enterprise",
        desc: "One standard across every department and site.",
      },
    ],
  },
  { label: "About Us", href: "/about-us" },
  // { label: "Contact Us", href: "/contact-us" },
  {
    label: "Resources",
    href: "/blog",
    children: [
      {
        label: "Blog",
        href: "/blog",
        desc: "IT and security insight from our team.",
      },
      {
        label: "Case Studies",
        href: "/case-study",
        desc: "Comtech Associates delivers enterprise networking for banks and large organizations.",
      },
      {
        label: "Events",
        href: "/events",
        desc: "Summits and expos where we meet partners.",
      },
      {
        label: "Leadership",
        href: "/leadership",
        desc: "Meet the people leading Comtech Associates.",
      },
      {
        label: "Careers",
        href: "/careers",
        desc: "Build your future with a team of passionate IT professionals.",
      },
      {
        label: "Awards",
        href: "/awards",
        desc: "Recognition from Cisco and Fortinet for our partnership and delivery.",
      },
    ],
  },
];

const Chevron = ({ open }: { open: boolean }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
  >
    <path d="M2.5 4.5 6 8l3.5-3.5" />
  </svg>
);

const ArrowCircle = () => (
  <span
    aria-hidden
    className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--p-700b)]/40 text-white transition-colors group-hover:bg-[var(--p-500)]"
  >
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  </span>
);

export function Header({ posts = [] }: { posts?: MenuPost[] }) {
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<string | null>(null);
  const [sub, setSub] = useState<string | null>(null);
  const [h, setH] = useState(0);
  // once the page moves, the bar gets a blurred backing so the menu stays readable over content
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const panels = useRef<Record<string, HTMLDivElement | null>>({});
  const path = usePathname() ?? "/";
  const showPostSidebar = posts.length > 2;

  const isActive = (href: string) =>
    href === "/" ? path === "/" : path === href || path.startsWith(href + "/");
  const itemActive = (it: NavItem) =>
    isActive(it.href) || !!it.children?.some((c) => isActive(c.href));

  useEffect(() => {
    const el = dd ? panels.current[dd] : null;
    if (!el) return;
    setH(el.offsetHeight);
    const ro = new ResizeObserver(() => setH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [dd]);

  const show = (k: string) => {
    setDd(k);
  };
  const hideNow = () => setDd(null);
  const close = () => {
    setOpen(false);
    setDd(null);
    setSub(null);
  };

  return (
    <header
      className={`wrap hdr${/^\/events?\/[^/]+/.test(path) ? " hdr-black" : ""}${scrolled ? " hdr-scrolled" : ""}`}
      onMouseLeave={hideNow}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          hideNow();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setDd(null);
      }}
    >
      <Link href="/" className="logo" onClick={close}>
        <Image
          src="/images/comtech-logo.png"
          alt="Comtech Associates"
          width={128}
          height={128}
          className="size-[52px] sm:size-[60px] min-[1101px]:size-[78px]"
        />
      </Link>

      <nav>
        {nav.map((it) => {
          const active = itemActive(it);
          const weight = { fontWeight: active ? 700 : 400 };
          if (!it.children) {
            return (
              <Link
                key={it.label}
                href={it.href}
                aria-current={active ? "page" : undefined}
                style={weight}
                onClick={close}
                onMouseEnter={hideNow}
              >
                {it.label}
              </Link>
            );
          }
          const isOpen = dd === it.label;
          return (
            <Link
              key={it.label}
              href={it.href}
              aria-current={active ? "page" : undefined}
              aria-haspopup="true"
              aria-expanded={isOpen}
              style={weight}
              className="bg-transparent! inline-flex items-center gap-1.5"
              onClick={close}
              onMouseEnter={() => show(it.label)}
              onFocus={() => show(it.label)}
            >
              {it.label}
              <Chevron open={isOpen} />
            </Link>
          );
        })}
      </nav>

      <div
        className={`absolute inset-x-5 top-full z-50 hidden pt-4 transition-opacity duration-150 min-[1101px]:block ${
          dd
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="mega-panel relative overflow-hidden rounded-[40px] shadow-[0_24px_60px_rgba(0,0,0,.6)] transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            height: h,
            background: "linear-gradient(180deg, #080808 0%, #100726 88%)",
          }}
        >
          {nav
            .filter((n) => n.children)
            .map((it) => {
              const on = dd === it.label;
              const items = it.children!;
              return (
                <div
                  key={it.label}
                  ref={(el) => {
                    panels.current[it.label] = el;
                  }}
                  aria-hidden={!on}
                  inert={!on}
                  className={`absolute inset-x-0 top-0 p-8 transition-[opacity,transform] duration-200 ease-out ${
                    on
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-1 opacity-0"
                  }`}
                >
                  <div className="mb-5 flex items-center gap-2 text-[20px] font-medium leading-[28px]">
                    <span>{it.label}</span>
                    <Chevron open={on} />
                  </div>
                  <div
                    className={`grid items-start gap-6 ${showPostSidebar ? "grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]" : ""}`}
                  >
                    <div>
                      <ul className="flex flex-wrap gap-4">
                        {items.map((c) => (
                          <li
                            key={c.label}
                            className={`min-w-0 grow ${
                              showPostSidebar
                                ? "basis-[calc((100%-1rem)/2)]"
                                : "basis-[calc((100%-2rem)/3)]"
                            }`}
                          >
                            <Link
                              href={c.href}
                              onClick={close}
                              aria-current={
                                isActive(c.href) ? "page" : undefined
                              }
                              className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-white/10 p-5 transition-colors hover:border-[var(--p-500)] hover:bg-white/5"
                            >
                              <span>
                                <span className="block text-[18px] font-medium leading-[25px]">
                                  {c.label}
                                </span>
                                {c.desc && (
                                  <span className="mt-1 block text-[16px] leading-[24px] text-white/80">
                                    {c.desc}
                                  </span>
                                )}
                              </span>
                              <ArrowCircle />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {showPostSidebar && (
                      <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                        {posts.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/blog/${p.slug}`}
                            onClick={close}
                            className="flex items-center gap-4 rounded-xl p-2 transition-colors hover:bg-white/10"
                          >
                            <Image
                              src={p.image}
                              alt={p.title}
                              width={104}
                              height={72}
                              sizes="104px"
                              className="h-[72px] w-[104px] shrink-0 rounded-lg object-cover"
                            />
                            <span className="min-w-0">
                              <span className="line-clamp-2 block text-[16px] font-medium leading-[23px]">
                                {p.title}
                              </span>
                              <span className="mt-1 block text-[15px] text-[#c9b6ff]">
                                Read More
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      <div className="hdr-cta flex items-center gap-3" onMouseEnter={hideNow}>
        <ThemeToggle />
        <Btn v="o" href="https://supportcomtech.net.pk/"
         className="support-login">
          Support Login
        </Btn>
        <Btn v="p" href="/contact-us">
          Get in touch
        </Btn>
      </div>

      <div className="mobile-actions">
        <ThemeToggle />
        <a
          href="tel:+922134404440"
          className="mobile-call"
          aria-label="Call Comtech Associates"
        >
          <FaPhone size={17} aria-hidden="true" />
        </a>
        <button
          type="button"
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            {open ? (
              <path d="M5 5l14 14M19 5L5 19" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div id="mobile-menu" className="mnav">
          {nav.map((it) =>
            it.children ? (
              <div key={it.label}>
                <div className="flex items-center justify-between">
                  <Link href={it.href} onClick={close}>
                    {it.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`${sub === it.label ? "Collapse" : "Expand"} ${it.label}`}
                    aria-expanded={sub === it.label}
                    className="p-3"
                    onClick={() =>
                      setSub((s) => (s === it.label ? null : it.label))
                    }
                  >
                    <Chevron open={sub === it.label} />
                  </button>
                </div>
                {sub === it.label && (
                  <div className="flex flex-col pl-4">
                    {it.children.map((c) => (
                      <Link key={c.label} href={c.href} onClick={close}>
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={it.label} href={it.href} onClick={close}>
                {it.label}
              </Link>
            ),
          )}
          <div className="mnav-cta">
            <Btn
              v="o"
              href="https://supportcomtech.net.pk/"
              className="support-login"
            >
              Support Login
            </Btn>
            <Btn v="p" href="/contact-us">
              Get in touch
            </Btn>
          </div>
        </div>
      )}
    </header>
  );
}
