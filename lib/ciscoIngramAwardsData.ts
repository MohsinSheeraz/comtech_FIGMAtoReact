import type { EventRecapData } from "@/components/EventRecap";

const osama = "Osama Zakaria Elshantaf, Cisco";

export const ciscoIngram: EventRecapData = {
  hero: {
    eyebrow: "Awards Night | 24 September 2026",
    title: "Comtech Associates Wins Five Cisco Awards at the Ingram Micro Gulf Awards Night 2026",
    text: "Five recognitions across innovation, cloud and AI, public sector and the SMB and mid-market segment.",
    button: "See the Awards",
    href: "#awards",
  },
  event: {
    label: "The Event",
    title: "Cisco and Ingram Micro Partner Awards 2026",
    paragraphs: [
      "The Cisco and Ingram Micro Partner Awards 2026 took place in Karachi, Pakistan on 24 September 2026. Organized by Ingram Micro Gulf in collaboration with Cisco Systems, the ceremony recognized excellence in technology partnerships, innovation, customer impact, cloud and AI adoption, public sector transformation and business growth.",
      "Comtech Associates attended and received five Cisco awards. The team joined Cisco leadership, Ingram Micro representatives and other technology partners.",
    ],
  },
  awards: {
    label: "Recognition",
    title: "The Five Awards",
    items: [
      {
        title: "Cisco Beyond the Blueprint Award",
        text: "Innovation, vision and execution beyond conventional expectations.",
        by: osama,
      },
      {
        title: "Cisco Cloud and AI Partner of the Year",
        text: "Excellence in cloud and AI technology adoption.",
        by: osama,
      },
      {
        title: "Cisco Public Sector Partner of the Year",
        text: "Contribution to public sector technology transformation.",
        by: osama,
      },
      {
        title: "Cisco Deal Award: Safe City (Cloud and AI)",
        text: "Solutions supporting smarter, more connected communities.",
        by: osama,
      },
      {
        title: "Cisco SMB and Mid-Market Partner of the Year",
        text: "Business impact through technology solutions for growing businesses.",
        by: "Mohamad Besher A., Cisco",
      },
    ],
  },
  highlights: {
    label: "Event Recap",
    title: "Event Highlights",
    items: [
      "Five Cisco awards in one evening, across five categories.",
      "The Comtech team received the Beyond the Blueprint Award together.",
      "Rehan Shaikh received the SMB and Mid-Market Partner of the Year Award.",
      "Abdul Rehman Zaheer received the Safe City (Cloud and AI) recognition.",
      "Cisco leadership from Pakistan and the region joined the evening.",
    ],
  },
  details: {
    label: "Event Details",
    title: "At a Glance",
    rows: [
      ["Event", "Cisco and Ingram Micro Partner Awards 2026"],
      ["Date", "24 September 2026"],
      ["City", "Karachi, Pakistan"],
      ["Organizer", "Ingram Micro Gulf in collaboration with Cisco Systems"],
      ["Event Type", "Corporate awards ceremony and partner recognition event"],
      ["Comtech's Role", "Attendee and award winner"],
    ],
  },
  team: {
    label: "Leadership",
    title: "Leadership and Team",
    people: [
      { name: "Muhammad Farooq Zaheer", role: "Chief Executive Officer", image: "/images/FarooqZaheer_Small.webp" },
      { name: "Abdul Rehman Zaheer", role: "Director", image: "/images/RehmanZaheer_Small.webp" },
      { name: "Rehan Shaikh", role: "Director of Sales", image: "/images/RehanSheikh_Small.webp" },
      // { name: "Faheem Khan", role: "Business Head" },
      // {
        // name: "Shoaib Hashmi",
        // role: "General Manager, Sales and Technical; Head of Infrastructure and Data Centre Solutions",
      // },
      // { name: "Irfan Ghauri", role: "Head of Solutions" },
      // { name: "Jibran Rufi", role: "Chief Technical Officer" },
    ],
  },
  guests: {
    label: "Cisco and Partner Guests",
    title: "Cisco and Partner Guests",
    people: [
      { name: "Kashif Ul Haque", role: "Country General Manager, Pakistan and Afghanistan, Cisco Systems", image: "/images/KashifulHaque_Small.webp" },
      { name: "Osama Zakaria Elshantaf", role: "Director and General Manager, Emerging Gulf and Levant, Cisco", image: "/images/OsamaZakaria_Small.webp" },
      // { name: "Mohamad Besher A.", role: "Systems Engineer, Cisco" },
      { name: "Arsalan Zahid", role: "System Architect, Cisco Pakistan", image: "/images/ArsalanZahid_Small.webp" },
      { name: "Abdul Rafay Essani", role: "Account Executive, Cisco Pakistan", image: "/images/AbdulRafay_Small.webp" },
      { name: "Ahsan Akhtar Khan", role: "Partner Account Manager, Cisco Pakistan", image: "/images/AhsanAkhtar_Small.webp" },
    ],
  },
  why: {
    label: "What the Awards Mean",
    title: "Five Recognitions, One Partnership",
    text: "Comtech Associates' five recognitions reflect its commitment to innovation, customer success, technology excellence and long-term partnership with Cisco.",
    quote: { by: "Muhammad Farooq Zaheer", role: "CEO, Comtech Associates" },
  },
  press: {
    label: "In the Press",
    title: "In the Press",
    items: [
      "TechJuice: Five Awards, One Milestone: Comtech Associates Honored at Ingram Micro Gulf and Cisco Awards Night",
      "NationPulse: Comtech Associates Wins Five Cisco Honors",
    ],
  },
  related: {
    label: "Related Solutions",
    title: "Related Solutions",
    items: [
      { title: "Enterprise Networking", href: "/services/networking-it-infrastructure" },
      { title: "Cloud and AI Infrastructure", href: "/services/data-center" },
      { title: "Cybersecurity", href: "/services/cyber-security" },
      { title: "Data Centre Solutions", href: "/services/data-center" },
      { title: "Public Sector Solutions", href: "/industries" },
      { title: "SMB and Mid-Market IT Solutions", href: "/services" },
    ],
  },
  social: {
    label: "Follow the Event",
    title: "Event Posts",
    groups: [
      {
        name: "LinkedIn",
        links: [
          "7518923505124405248", "7516741044898639873", "7516380576883515392", "7516050698497601536",
          "7515658974726168576", "7515304508755963904", "7511747039144071168",
        ].map((id) => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`),
      },
      {
        name: "Facebook",
        links: [
          "https://www.facebook.com/share/v/1E8kwdyE1v/",
          ...["1QqDbQ8s5B", "1A4gRUQZTw", "1bsfmJ6bWe", "1NRY12pB73", "1f7j4V52K6"].map(
            (id) => `https://www.facebook.com/share/p/${id}/`,
          ),
          "https://www.facebook.com/reel/3987043518096442/",
        ],
      },
      {
        name: "Instagram",
        links: ["DeyXRG5SrO1", "Dei2Ryrlp3L", "DegSZU_llZJ", "Ded8aJRmwG1", "DebKgwYlp52", "DeYo2RJjLyh", "Dd_XPDOybKt"].map(
          (id) => `https://www.instagram.com/p/${id}/`,
        ),
      },
    ],
  },
  cta: {
    title: "Continue the Conversation",
    text: "Talk to our engineers about enterprise networking, cloud and AI, and public sector projects.",
    label: "Contact Sales",
    href: "/contact-us",
  },
};

export const ciscoIngramArticles = [
  {
    outlet: "TechJuice",
    title: "Five Awards, One Milestone: Comtech Associates Honored at Ingram Micro Gulf x Cisco Awards Night",
    url: "https://www.techjuice.pk/five-awards-one-milestone-comtech-associates-honored-at-the-ingram-micro-gulf-x-cisco-awards-night-in-pakistan/",
  },
  {
    outlet: "NationPulse",
    title: "Comtech Associates Wins Five Cisco Honors",
    url: "https://nationpulse.uk/comtech-associates-wins-five-cisco-honors-at-ingram-micro-gulf-awards",
  },
];

export const ciscoIngramVideos = [
  {
    src: "/videos/cisco-ingram/award-night.mp4",
    poster: "/videos/cisco-ingram/award-night.webp",
    title: "Cisco and Comtech Award 2026",
    meta: "Award night · 1:21",
  },
  {
    src: "/videos/cisco-ingram/partner-awards.mp4",
    poster: "/videos/cisco-ingram/partner-awards.webp",
    title: "Cisco Partner Awards 2026",
    meta: "Event recap · 0:40",
  },
];
