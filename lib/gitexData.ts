/* Content for the GITEX Global 2026 landing page (app/event/gitex-global-2026).
   Copy follows the client's Figma file; edit text here rather than in the components. */

export const gitexNav = [
  { label: "About", href: "#about" },
  { label: "Why Meet Us", href: "#why-meet-us" },
  { label: "Awards", href: "#awards" },
  { label: "Leadership", href: "#leadership" },
];

export const gitexHero = {
  pill: ["GITEX GLOBAL 2026", "EXPO CITY DUBAI", "8 TO 11 DECEMBER"],
  titleTop: "Meet Comtech Associates",
  titleAt: "at",
  titleGradient: "GITEX Global 2026",
  text: [
    "Comtech Associates attended GITEX Global 2026 in Dubai. Our CEO, Muhammad Farooq Zaheer, met",
    "customers and partners to discuss infrastructure strategy, security posture and technology partnerships.",
  ],
};

export const gitexAbout = {
  eyebrow: "ABOUT THE EVENT",
  title: ["About GITEX", "Global 2026"],
  text: "GITEX Global brings enterprises, government bodies and technology vendors together in Dubai each December. Comtech Associates attended to meet customers and partners in person.",
  facts: [
    { label: "GITEX Summit", text: "7 December | Dubai World Trade Centre (invite only)" },
    { label: "GITEX Global Expo", text: "8 to 11 December | Dubai Exhibition Centre, Expo City Dubai" },
    { label: "Comtech Associates", text: "Attended. Executive meetings held 8 to 11 December." },
  ],
  image: "/images/gitex/gitex-stage.jpg",
  imageAlt: "Keynote stage and audience at GITEX Global in Dubai",
};

export const gitexCompany = {
  eyebrow: "ABOUT COMTECH ASSOCIATES",
  title: ["Enterprise Infrastructure, Delivered", "and Supported"],
  text: "For more than a decade, Comtech Associates has designed, deployed and supported the networking, security and data center infrastructure that banks, hospitals, telecom operators and large enterprises depend on. We are a Cisco partner across Networking, Security, Services, and Cloud and AI Infrastructure, and work with 15 technology partners.",
  stats: [
    { value: "10+", label: "years in operation", tone: "blue" },
    { value: "1000+", label: "projects delivered", tone: "orange" },
    { value: "15", label: "technology partners", tone: "blue" },
    { value: "5", label: "Cisco awards in 2026", tone: "orange" },
  ] as const,
  approach: "Our approach: listen before recommending, understand before proposing,",
  approachAccent: "solve before selling.",
};

export const gitexPartnerLogos = [
  { src: "/images/CiscoPartnerOriginalLogo_Dark.png", alt: "Cisco Partner" },
  { src: "/images/partner-logos/fortinet-marquee.png", alt: "Fortinet" },
  { src: "/images/partner-logos/huawei-official.png", alt: "Huawei" },
  { src: "/images/partner-logos/hpe-wordmark.svg", alt: "HPE" },
  { src: "/images/partner-logos/h3c-official.png", alt: "H3C" },
  { src: "/images/partner-logos/dell.svg", alt: "Dell Technologies" },
  { src: "/images/partner-logos/broadcom-official.png", alt: "Broadcom / VMware" },
  { src: "/images/partner-logos/kaspersky.svg", alt: "Kaspersky" },
  { src: "/images/partner-logos/sangfor-transparent.png", alt: "Sangfor" },
  { src: "/images/partner-logos/avaya.svg", alt: "Avaya" },
  { src: "/images/PolycomLogoTransparent.png", alt: "Poly" },
  { src: "/images/partner-logos/grandstream-official.png", alt: "Grandstream" },
  { src: "/images/partner-logos/tp-link-official.svg", alt: "TP-Link" },
  { src: "/images/partner-logos/dlink-official.svg", alt: "D-Link" },
  { src: "/images/uniquitiLogo.png", alt: "Ubiquiti" },
];

export const gitexExpect = {
  eyebrow: "THE EXECUTIVE MEETING",
  title: ["What to Expect From", "a Meeting With Our", "CEO"],
  text: "Each meeting is a structured, one-to-one discussion with Muhammad Farooq Zaheer, CEO of Comtech Associates, held during GITEX Global.",
  steps: [
    {
      n: "01",
      title: "Understand Your Priorities",
      text: "A review of your infrastructure, security and operational objectives, and the constraints that shape them.",
    },
    {
      n: "02",
      title: "Share Our Experience",
      text: "Insight from Comtech Associates’ delivery work across financial services, the public sector and enterprise, and from Cisco Partner Summit 2026.",
    },
    {
      n: "03",
      title: "Define the Next Step",
      text: "An agreed follow-up, such as a technical working session with the relevant Comtech Associates specialists, in person or remote.",
    },
  ],
};

export const gitexValue = {
  eyebrow: "THE VALUE OF THE CONVERSATION",
  title: "Value of the Meeting",
  cards: [
    {
      title: "Executive-Level Access",
      text: "Direct discussion with the CEO, with clear ownership of any follow-up.",
    },
    {
      title: "Informed Perspective",
      text: "An experienced view of your technology roadmap from a team that delivers and supports enterprise infrastructure.",
    },
    {
      title: "Cisco Ecosystem Insight",
      text: "Context on Cisco’s direction and partner ecosystem from a partner that attended Cisco Partner Summit 2026.",
    },
    {
      title: "Continuity After the Event",
      text: "A named point of contact at Comtech Associates, and a defined path from discussion to delivery.",
    },
  ],
};

export const gitexAwards = {
  eyebrow: "RECOGNIZED BY CISCO AND FORTINET",
  title: "Awards and Recognition",
  text: "Comtech Associates has received recognition from Cisco and Fortinet since 2024, including five Cisco awards in 2026, as well as One Cisco Partner of the Year at Cisco Partner Summit 2026 in Vancouver.",
  featured: {
    year: "2026",
    title: ["One Cisco Partner of the Year", "(MEA-TRC theatre)"],
    place: ["Cisco Partner Summit 2026,", "Vancouver, Canada"],
  },
  lists: [
    {
      title: "Five awards at the Ingram Micro Gulf x Cisco Awards Night",
      items: [
        "Cisco Beyond the Blueprint Award",
        "Cisco Cloud & AI Partner of the Year",
        "Cisco Public Sector Partner of the Year",
        "Cisco Deal (Cloud & AI Award)",
        "Cisco SMB & Mid-Market Partner of the Year",
      ],
    },
    {
      title: "2025 and 2024",
      items: [
        "Cisco SMB Partner Award (2025)",
        "Cisco Individual Excellence Award (2025)",
        "Fortinet Select Champions Award (2025)",
        "Cisco SMB Emerging Partner of the Year (2024)",
      ],
    },
  ],
};

const bio =
  "Leads Comtech Associates’ strategy and operations. Represented the company at Cisco Partner Summit 2026 and has overseen deployments including BankIslami’s Cisco ACI rollout.";

/* `photo` places the cut-out inside the card exactly as it sits in the Figma frame
   (percentages of the card's width/height). */
export const gitexLeaders = {
  eyebrow: "MEET THE TEAM",
  title: "Leadership Team",
  text: "Muhammad Farooq Zaheer leads Comtech Associates’ meetings at GITEX Global.",
  people: [
    {
      name: "MUHAMMAD FAROOQ ZAHEER",
      role: "CEO, Comtech Associates",
      image: "/images/gitex/leader-farooq-zaheer.png",
      photo: { left: "-13%", top: "-1.2%", width: "126%" },
      bio,
      linkedin: "linkedin.com/in/farooqzaheer",
    },
    {
      name: "REHAN SHAIKH",
      role: "Director Sales, Pakistan & UAE",
      image: "/images/gitex/leader-rehan-shaikh.png",
      photo: { left: "-31.6%", top: "-4.2%", width: "163%" },
      bio: "Leads sales and client relationships across Pakistan and the UAE, including the Karakoram Bank SD-WAN engagement.",
      linkedin: "linkedin.com/in/rehanshaikh02",
    },
    {
      name: "ABDUL REHMAN ZAHEER",
      role: "Director",
      image: "/images/gitex/leader-abdul-rehman-zaheer.png",
      photo: { left: "-30.4%", top: "-19.7%", width: "164%" },
      bio: "Supports strategic operations and growth, aligning day-to-day execution with the company’s long-term direction.",
    },
  ],
};

export const gitexBooking = {
  eyebrow: "BOOK A MEETING",
  title: "Schedule a Meeting With Our CEO",
  text: "Select a preferred time between 8 and 11 December. Our team will confirm availability and the meeting location by email.",
  days: [
    { day: 8, weekday: "Tuesday" },
    { day: 9, weekday: "Wednesday" },
    { day: 10, weekday: "Thursday" },
    { day: 11, weekday: "Friday" },
  ],
  times: ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"],
  topics: [
    "Network & Infrastructure Modernization",
    "Cybersecurity",
    "Data Center & Cloud",
    "Managed IT",
    "Technology Partnership",
    "Other",
  ],
  email: "info@comtech.net.pk",
  phone: "+92 21 3440 4440",
};

export const gitexFooter = {
  text: "Enterprise networking, cybersecurity, and IT infrastructure across Pakistan.",
  columns: [
    {
      title: "The summit",
      links: [
        { label: "About Event", href: "#about" },
        { label: "Leadership", href: "#leadership" },
        { label: "Contact Us", href: "/contact-us" },
        { label: "Conversations", href: "#why-meet-us" },
      ],
    },
    {
      title: "Comtech Associates",
      links: [
        { label: "Our company", href: "/about-us" },
        { label: "Achievements", href: "#awards" },
        { label: "Awards", href: "#awards" },
        { label: "Talk to Our Team", href: "/contact-us" },
      ],
    },
    {
      title: "Our offices",
      links: [
        { label: "Karachi", href: "/contact-us" },
        { label: "Islamabad", href: "/contact-us" },
        { label: "Lahore", href: "/contact-us" },
        { label: "Quetta", href: "/contact-us" },
      ],
    },
  ],
  copyright: "© 2026 Comtech Associates. All rights reserved",
};
