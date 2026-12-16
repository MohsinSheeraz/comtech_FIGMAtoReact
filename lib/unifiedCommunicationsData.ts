/**
 * All copy for /resources/unified-communications lives here.
 * Edit text, links or add/remove items in these arrays. The page file needs no changes.
 * Meta title/description are in lib/seo-pages.ts (path "/resources/unified-communications").
 */

export const ucPath = "/resources/unified-communications";

export const ucHero = {
  eyebrow: "UNIFIED COMMUNICATIONS & COLLABORATION",
  title: "Enterprise Communications That Work as One",
  text: "Comtech Associates designs, deploys and supports IP telephony, video conferencing and collaboration platforms from Cisco, Avaya, Poly and Grandstream, integrated with your network and security.",
  primary: "Talk to Our Communications Team",
  primaryHref: "/contact-us",
};

// [value, label]
export const ucStats: [string, string][] = [
  ["4", "Communications Platforms"],
  ["10+ Years", "In Operation"],
  ["250+", "Projects Delivered"],
];

export const ucDeliver = {
  eyebrow: "WHAT WE DELIVER",
  title: "Communications Built on Your Network",
  sub: "Voice, video and collaboration depend on a network designed for them. We plan both together.",
  // [title, text]
  items: [
    [
      "IP Telephony",
      "Enterprise IP telephony and PBX systems for single offices through multi-branch contact centers, on Avaya, Cisco and Grandstream platforms.",
    ],
    [
      "Video Conferencing",
      "Meeting-room video systems, headsets and collaboration devices from Poly and Cisco for reliable meetings across sites.",
    ],
    [
      "Unified Communications",
      "Voice, messaging, meetings and presence brought together on one platform for hybrid teams.",
    ],
    [
      "Contact Center",
      "Contact center solutions for organizations with high call volumes and strict uptime needs.",
    ],
    [
      "Network and Security Integration",
      "QoS, wireless and segmentation designed so calls and meetings stay clear and secure.",
    ],
    [
      "Licensing, Support and Warranty",
      "Licensing, deployment, maintenance, warranty and technical support for the platforms we deploy.",
    ],
  ] as [string, string][],
};

export const ucPlatforms = {
  eyebrow: "PLATFORMS",
  title: "Our Communications Partners",
  // [name, text, href]  (each card links to the partner page)
  items: [
    [
      "Cisco",
      "Collaboration solutions within the Cisco portfolio.",
      "/partners/cisco",
    ],
    [
      "Avaya",
      "Enterprise IP telephony, unified communications and contact center solutions.",
      "/partners/avaya",
    ],
    [
      "Poly",
      "Enterprise headsets, video conferencing and collaboration devices.",
      "/partners/hp-poly",
    ],
    [
      "Grandstream",
      "IP PBX, VoIP telephony, networking, wireless and unified communications.",
      "/partners/grandstream",
    ],
  ] as [string, string, string][],
};

export const ucApproach = {
  eyebrow: "OUR APPROACH",
  title: "How We Deliver Communications",
  // [number, title, text]
  steps: [
    ["01", "Discover & Assess", "Call volumes, sites, devices and network readiness."],
    ["02", "Consult & Design", "Platform and network design matched to your teams."],
    ["03", "Deploy & Integrate", "Installation and migration sequenced around live operations."],
    ["04", "Validate & Handover", "Call quality testing, documentation and user handover."],
    ["05", "Manage & Optimize", "Maintenance, licensing, warranty and technical support."],
  ] as [string, string, string][],
};

export const ucWhy = {
  eyebrow: "WHY COMTECH ASSOCIATES",
  title: "Why Organizations Choose Comtech Associates",
  items: [
    ["One Accountable Team", "Network, security and communications from a single partner."],
    [
      "Multi-Vendor Design",
      "We recommend the platform that fits, not the one on top of a price list.",
    ],
    [
      "Experienced Technical Professionals",
      "Backed by implementation expertise and ongoing customer support.",
    ],
    ["Support After Go-Live", "Maintenance and warranty continue after deployment."],
  ] as [string, string][],
};

export const ucFaq = {
  eyebrow: "FAQ",
  title: "Straight Answers",
  // [question, answer]
  items: [
    [
      "Can you integrate telephony with our existing network?",
      "Yes. We assess your network first so voice and video quality are protected.",
    ],
    [
      "Do you support contact centers?",
      "Yes. We design telephony infrastructure for the call volume and uptime that contact centers need.",
    ],
    [
      "Which vendors do you work with?",
      "Cisco, Avaya, Poly and Grandstream, among our 15 technology partners.",
    ],
    [
      "Do you support what we already run?",
      "Yes. We assess existing platforms before proposing any change.",
    ],
  ] as [string, string][],
};

export const ucRelated = {
  eyebrow: "RELATED",
  title: "You Might Also Need",
  // [title, text, button label, href]
  items: [
    [
      "Network & IT Infrastructure",
      "The network layer that carries voice and video.",
      "Explore Network & IT Infrastructure",
      "/services/networking-it-infrastructure",
    ],
    [
      "Cybersecurity",
      "Secure access and protection for communications platforms.",
      "Explore Cybersecurity",
      "/services/cyber-security",
    ],
    [
      "IT & Managed Services",
      "Licensing, support and lifecycle management.",
      "Explore IT & Managed Services",
      "/services/managed-it-services",
    ],
  ] as [string, string, string, string][],
};

export const ucCta = {
  title: "Plan Communications That Work as One",
  text: "Tell us how your teams call, meet and collaborate today, and we will recommend the platform and support model that fit.",
  label: "Plan My Communications Upgrade",
};
