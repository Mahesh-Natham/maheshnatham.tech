/**
 * ------------------------------------------------------------------
 * SITE CONFIGURATION
 * ------------------------------------------------------------------
 * This is the single source of truth for all personal content shown on
 * the site. Swap the placeholder values below for your own and every
 * section (hero, about, contact, footer, metadata) updates automatically.
 *
 * Nothing in `src/components` hard-codes personal information.
 * ------------------------------------------------------------------
 */

export const site = {
  /** Your full name. Used in the hero, header wordmark, and metadata. */
  name: "Durga Mahesh Natham",

  /** Short name used in the header wordmark where space is tight. */
  shortName: "Mahesh Natham",

  /** Short, professional title. Appears under the name in the hero. */
  role: "Power Electronics Hardware Engineer",

  /**
   * One-line positioning statement. Written for scanning, not reading.
   * Aim for ~12 words. Appears large in the hero.
   */
  tagline: "Power electronics, from model to bench.",

  /** Where you are based. Shown in the hero meta and footer. */
  location: "New Delhi, India",

  /** Availability line. Set to an empty string to hide. */
  availability: "Open to PhD and research collaborations",

  /** Canonical production URL. Used for metadata, sitemap and OG tags. */
  url: "https://www.maheshnatham.tech",

  /** Public email. The contact section links to this with mailto. */
  email: "maheshnatham22@gmail.com",

  /** Path under /public to a downloadable CV. Set to an empty string to hide the button. */
  resume: "",

  /** Phone, shown in the contact section. Set to an empty string to hide. */
  phone: "" as string,

  /** Social links. Add or remove entries freely; icons resolve by `id`. */
  socials: [
    { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/mahesh-natham" },
    { id: "github", label: "GitHub", href: "https://github.com/Mahesh-Natham" },
    { id: "mail", label: "Email", href: "mailto:maheshnatham22@gmail.com" },
  ] satisfies SocialLink[],

  /** SEO defaults. Keep description under ~155 characters. */
  seo: {
    title: "Durga Mahesh Natham — Power Electronics Hardware Engineer",
    description:
      "Portfolio of Durga Mahesh Natham: power electronics hardware design, grid-connected inverters, EV charging infrastructure, PCB layout, control systems and MATLAB/Simulink.",
    keywords: [
      "power electronics",
      "hardware engineer",
      "grid-connected inverter",
      "PCB design",
      "control systems",
      "MATLAB Simulink",
      "STM32",
      "EVSE",
      "Altium Designer",
    ],
    /** Path relative to /public. Recommended 1200x630. */
    ogImage: "/images/og.png",
  },
} as const;

export type SocialId = "github" | "linkedin" | "twitter" | "dribbble" | "instagram" | "youtube" | "mail" | "scholar";

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
}

/** Primary navigation. `href` values starting with `/#` scroll to sections on the home page. */
export const navigation = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Research", href: "/#research" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/#contact" },
] as const;

/**
 * About section content.
 * `principles` renders as a numbered list; `tools` feeds the marquee.
 */
export const about = {
  heading: "From block diagram to a board that runs on the bench.",
  paragraphs: [
    "I am an M.Tech graduate in Autonomous Electric Vehicles from Mahindra University, with research and industry experience in power electronics. My work covers the full development cycle: schematic capture and multi-layer PCB layout in Altium, gate-drive and sensing design, controller design and tuning in MATLAB/Simulink, STM32 firmware in Embedded C, and hardware bring-up with an oscilloscope and power analyser in hand.",
    "At Mahindra University I worked on grid-connected converter control and a reduced-scale electric vehicle research platform. My industry work includes EV charger test equipment, emulators and regenerative loads.",
  ],
  principles: [
    {
      title: "Model first, then solder",
      body: "Every controller starts as a Simulink model with loop gain tuned from phase margin and crossover targets. Hardware only begins once the simulation behaves.",
    },
    {
      title: "Layout is part of the circuit",
      body: "Separating power and signal layers, keeping gate loops tight and placing sensing carefully matter as much as the schematic. I treat PCB layout as a design task, not a drafting one.",
    },
    {
      title: "Measure, do not assume",
      body: "THD, efficiency and transient response are measured on the bench with a power analyser and scope, then fed back into the next iteration.",
    },
    {
      title: "Firmware is half the hardware",
      body: "I write the STM32 firmware for my own boards and understand the hardware-firmware interface well enough to debug either side.",
    },
  ],
  tools: [
    "Altium Designer",
    "MATLAB / Simulink",
    "Embedded Coder",
    "PLECS",
    "LTspice",
    "STM32",
    "ESP32",
    "Embedded C",
    "CAN",
    "Modbus RTU / TCP",
    "LabVIEW",
    "SVPWM / FOC",
    "PR & PI Control",
    "HIL Testing",
  ],
  /** Path relative to /public. A portrait, ideally 4:5 ratio. Set to undefined to show a plain swatch. */
  portrait: undefined as string | undefined, // e.g. "/images/portrait.jpg"
  /** Short experience timeline. Newest first. */
  experience: [
    { period: "Industry R&D", role: "Technical Lead, Power Electronics R&D", org: "Silov Solutions (IIT Delhi Incubated)" },
    { period: "2025", role: "Intern, Power Electronics Hardware & Software", org: "Silov Solutions" },
    { period: "2024 — 2025", role: "Junior Research Fellow", org: "Evolve Lab, Mahindra University" },
    { period: "2023 — 2025", role: "M.Tech, Autonomous Electric Vehicles", org: "Mahindra University" },
    { period: "2020 — 2023", role: "B.Tech, Electrical & Electronics Engineering", org: "Dhanekula Institute of Engineering & Technology" },
  ],
} as const;

/**
 * Research output: papers and patents. Rendered in the Research section.
 * `status` is shown as a small tag. Add a `link` when a DOI or patent URL exists.
 */
export interface Publication {
  kind: "paper" | "patent";
  title: string;
  venue: string;
  year: string;
  status: string;
  link?: string;
}

export const research: Publication[] = [
  {
    kind: "paper",
    title: "Hardware-Agnostic Real-Time Control of Grid-Connected Inverters Using a Hybrid Development Methodology",
    venue: "IEEE SEFET 2026, International Conference on Sustainable Energy, Electronics, and Future Technologies",
    year: "2026",
    status: "Submitted",
  },
  {
    kind: "paper",
    title: "An Event-Triggered Dual-Polarity Gate Clamp for GaN HEMT Gate Oscillation Suppression",
    venue: "Journal paper",
    year: "2025",
    status: "Under review",
  },
  {
    kind: "patent",
    title: "Automated Electric Vehicle Charging with Adaptive Movement Mechanism",
    venue: "Indian Patent Office, Pub. No. 202411085432",
    year: "2024",
    status: "Published",
  },
  {
    kind: "patent",
    title: "A Compact Dual-Mode Converter for Dynamic Energy Optimisation",
    venue: "Indian Patent Office · Granted 8 July 2026",
    year: "2026",
    status: "Granted",
  },
];
