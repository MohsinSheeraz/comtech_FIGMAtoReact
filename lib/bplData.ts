import type { EventRecapData } from "@/components/EventRecap";
import { bplGallery } from "@/lib/bplGallery";

export const bpl: EventRecapData = {
  hero: {
    eyebrow: "Event Recap | 21 November 2026",
    title: "Comtech Associates Celebrates the Grand Finale of the Bankers Premier League",
    text: "A corporate cricket tournament bringing Pakistan's banking sector together on the field.",
    button: "View Gallery",
    href: "#gallery",
  },
  event: {
    label: "The Event",
    title: "Bankers Premier League Grand Finale 2026",
    paragraphs: [
      "The Bankers Premier League is a corporate cricket tournament for Pakistan's banking sector. Comtech Associates hosted and sponsored the Grand Finale and Closing Ceremony at NBP Sports Complex, Clifton, Karachi on 21 November 2026.",
      "The tournament promotes sportsmanship, teamwork, professional networking and healthy competition. It brought together bankers, banking executives, CEOs, CTOs and senior representatives from the financial sector.",
    ],
  },
  happened: {
    label: "The Grand Finale",
    title: "The Grand Finale",
    items: [
      {
        text: "The final was played between HBL and Bank AL Habib (BAHL). BAHL won by 3 runs and took the Bankers Premier League Season 2 trophy. HBL received the runner-up trophy.",
      },
      {
        text: "At the closing ceremony, Muhammad Farooq Zaheer and Kashif Ul Haque, Country General Manager, Pakistan and Afghanistan, Cisco Systems, addressed the gathering. Trophies, winner shields and individual recognition awards were presented to the winning team, the runners-up and outstanding participants.",
      },
    ],
  },
  highlights: {
    label: "Event Recap",
    title: "Event Highlights",
    items: [
      "Hosted the Grand Finale of the Bankers Premier League, with leading banking institutions competing.",
      "Final between HBL and BAHL, won by BAHL by 3 runs.",
      "Guests included Nassir Salim, President and CEO, HBL; Muhammad Faisal Anwar, CTO, HBL; and Kashif Ul Haque, Cisco Systems.",
      "Closing address by Comtech Associates' CEO on sportsmanship and corporate engagement through sport.",
      "Shields, trophies and recognition awards presented on the field.",
    ],
  },
  details: {
    label: "Event Details",
    title: "At a Glance",
    rows: [
      ["Event", "Bankers Premier League Grand Finale and Closing Ceremony"],
      ["Date", "21 November 2026"],
      ["Venue", "NBP Sports Complex, Clifton"],
      ["City", "Karachi, Pakistan"],
      ["Organizer", "Comtech Associates"],
      ["Event Type", "Corporate cricket tournament"],
      ["Comtech's Role", "Host and sponsor"],
      ["Audience", "Bankers, banking executives, CEOs, CTOs and senior financial sector representatives"],
    ],
  },
  team: {
    label: "Leadership",
    title: "Leadership and Team",
    people: [
      { name: "Muhammad Farooq Zaheer", role: "Chief Executive Officer", image: "/images/FarooqZaheer_Small.webp" },
      { name: "Abdul Rehman Zaheer", role: "Director", image: "/images/RehmanZaheer_Small.webp" },
      { name: "Rehan Shaikh", role: "Director of Sales", image: "/images/RehanSheikh_Small.webp" },
      // { name: "Abdul Rehman Afzal", role: "Chief Marketing Officer, Event Organizing Team" },
      // { name: "Abdul Aleem Quershi", role: "Marketing Manager, Event Organizing Team" },
      // { name: "Absar Ahmed", role: "Customer Execution Manager, Event Organizing Team" },
      // { name: "Taha Zaidi", role: "Creative Designer, Event Organizing Team" },
      // { name: "Ammar Shah", role: "SEO Specialist, Event Organizing Team" },
      // { name: "Jibran Rufi", role: "Chief Technical Officer" },
      // { name: "Fariha Aqeel", role: "Comtech Associates Team" },
      // { name: "Bushra Anis", role: "Executive Assistant to the CEO and Directors" },
    ],
  },
  guests: {
    label: "Cisco Pakistan",
    title: "Cisco Pakistan",
    people: [
      { name: "Kashif Ul Haque", role: "Country General Manager, Pakistan and Afghanistan, Cisco Systems", image: "/images/KashifulHaque_Small.webp" },
      { name: "Abdul Rafay Essani", role: "Account Executive", image: "/images/AbdulRafay_Small.webp" },
      { name: "Ahsan Akhtar Khan", role: "Partner Account Manager", image: "/images/AhsanAkhtar_Small.webp" },
    ],
  },
  why: {
    label: "Why We Host",
    title: "Relationships Beyond Business",
    text: "Comtech Associates believes in building strong corporate relationships beyond business, through collaboration, engagement and shared experiences. The tournament lets us strengthen relationships across the banking sector in a setting that goes beyond meetings.",
  },
  gallery: {
    label: "Gallery",
    title: "Event Gallery",
    dir: "/images/bpl",
    items: bplGallery,
    alt: "Bankers Premier League Grand Finale 2026, hosted by Comtech Associates",
  },
  videos: {
    label: "Watch",
    title: "Final Match Highlights",
    landscape: true,
    items: [
      {
        src: "/videos/bpl/final-highlights.mp4",
        poster: "/videos/bpl/final-highlights.webp",
        title: "BPL Final Match Highlights",
        meta: "HBL vs Bank AL Habib · 0:46",
      },
    ],
  },
  social: {
    label: "Follow the Event",
    title: "Event Posts",
    groups: [
      {
        name: "LinkedIn",
        links: ["7531357066700009472", "7530886044242669569"].map(
          (id) => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`,
        ),
      },
      {
        name: "Facebook",
        links: ["https://www.facebook.com/share/p/1CSyqs5bDk/", "https://www.facebook.com/share/v/1LVxL9UjHt/"],
      },
      {
        name: "Instagram",
        links: ["DgHbrIAkQRC", "DgHcHOkkZ7s", "DgKsfkQRbZ-"].map((id) => `https://www.instagram.com/p/${id}/`),
      },
    ],
  },
  cta: {
    title: "Continue the Conversation",
    text: "Connect with Comtech Associates to talk about technology for your bank or financial institution.",
    label: "Connect With Us",
    href: "/contact-us",
  },
};
