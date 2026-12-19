import type { EventRecapData } from "@/components/EventRecap";

export const agm: EventRecapData = {
  hero: {
    eyebrow: "Company Event | 13 December 2025",
    title: "One Team. One Vision. Many Achievements.",
    text: "Comtech Associates celebrates a year of growth and achievement at its 7th Annual General Meeting.",
    button: "Meet Our Leadership",
    href: "/leadership",
  },
  event: {
    label: "The Event",
    title: "7th Annual General Meeting 2025",
    paragraphs: [
      "Comtech Associates held its 7th Annual General Meeting on 13 December 2025 at Avari Tower, Karachi. The meeting brought together the leadership, management and teams to review the year's progress, recognize employee contributions, set priorities for the year ahead and align around a shared vision.",
    ],
  },
  happened: {
    label: "What Happened",
    title: "A Day for the Whole Team",
    items: [
      { lead: "Growth presentation", text: "a review of the company's growth, progress and achievements over the year." },
      {
        lead: "Leadership addresses",
        text: "Muhammad Farooq Zaheer and Rehan Shaikh spoke to the team about business performance and the company's future direction.",
      },
      { lead: "Team activities", text: "the team came together for the day." },
      {
        lead: "Employee recognition",
        text: "employee awards and cash prizes were presented for outstanding contributions and performance, including the Employee of the Year Award.",
      },
    ],
  },
  details: {
    label: "Event Details",
    title: "At a Glance",
    rows: [
      ["Event", "Comtech Associates 7th Annual General Meeting 2025"],
      ["Date", "13 December 2025"],
      ["Venue", "Avari Tower"],
      ["City", "Karachi, Pakistan"],
      ["Host", "Comtech Associates"],
      ["Event Type", "Annual General Meeting and corporate event"],
      ["Audience", "Comtech Associates leadership, management and employees"],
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
      // { name: "Jibran Rufi", role: "Chief Technical Officer" },
    ],
  },
  // guests: {
  // label: "Organizing Team",
  // title: "The Organizing Team",
  // people: [
  // { name: "Abdul Rehman Afzal", role: "Chief Marketing Officer" },
  // { name: "Abdul Aleem Quershi", role: "Marketing Manager" },
  // { name: "Absar Ahmed", role: "Customer Execution Manager" },
  // ],
  // },
  why: {
    label: "Why It Matters",
    title: "The People Behind Our Progress",
    text: "Comtech Associates values the people behind its progress. The AGM reflects a commitment to stronger collaboration, continued growth and building a smarter future together.",
  },
  social: {
    label: "Follow the Event",
    title: "Event Posts",
    groups: [
      { name: "Instagram", links: ["https://www.instagram.com/p/DSXFvFjiqW_/"] },
      {
        name: "LinkedIn",
        links: ["https://www.linkedin.com/feed/update/urn:li:activity:7406999189509021698/"],
      },
      { name: "Facebook", links: ["https://www.facebook.com/share/r/1A6m64T3VN/"] },
    ],
  },
  cta: {
    title: "Learn More About Comtech Associates",
    text: "Meet the leadership and the team behind our work, and our commitment to business growth and technology excellence.",
    label: "About Us",
    href: "/about-us",
    secondary: { label: "Leadership", href: "/leadership" },
  },
};
