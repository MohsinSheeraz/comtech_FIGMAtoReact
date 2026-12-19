import Link from "next/link";

const assets = "https://comtech.net.pk/wp-content/uploads/2026/09";

export const itcnNav = [
  { label: "The Event", href: "#the-event" },
  { label: "What We Presented", href: "#presented" },
  { label: "Team", href: "#team" },
  { label: "Recognition", href: "#recognition" },
  { label: "Gallery", href: "#gallery" },
];

export function ItcnHeader({
  nav = itcnNav,
  button = { label: "View Event Gallery", href: "#gallery" },
}: {
  nav?: { label: string; href: string }[];
  button?: { label: string; href: string };
}) {
  return (
    <header className="relative z-20 mx-auto flex h-[120px] w-full max-w-[1400px] items-center justify-between gap-4 px-5">
      <div className="flex items-center gap-5">
        <Link href="/" aria-label="Comtech Associates home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${assets}/COMTECH-TAG-2-1.png`} alt="Comtech Associates" width={72} height={72} className="size-[72px]" />
        </Link>
        <span aria-hidden className="h-10 w-px bg-white/25" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${assets}/Group-5.png`} alt="Cisco Partner" width={117} height={77} className="h-auto w-[78px]" />
      </div>

      <nav aria-label="Page sections" className="hidden min-[1150px]:block">
        <ul className="flex items-center gap-1">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="whitespace-nowrap px-5 py-3 text-[15px] text-white transition-colors hover:text-[#02c8ff]">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-3">
        <a href={button.href} className="itx-btn hidden sm:inline-flex">
          {button.label}
        </a>
        <details className="group relative min-[1150px]:hidden">
          <summary
            aria-label="Menu"
            className="grid size-11 cursor-pointer list-none place-items-center rounded-lg border border-[#02c8ff]/40 text-[#02c8ff] [&::-webkit-details-marker]:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <ul className="itx-card absolute right-0 top-14 w-60 p-3">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="block rounded-lg px-4 py-3 text-white hover:text-[#02c8ff]">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </header>
  );
}
