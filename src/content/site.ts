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
  currentRole: "Technical Engineer, Power Electronics R&D",
  affiliation: "Silov Solutions Pvt Ltd",

  /**
   * One-line positioning statement. Written for scanning, not reading.
   * Aim for ~12 words. Appears large in the hero.
   */
  tagline: "Power electronics, with AI in the workflow.",

  /** Where you are based. Shown in the hero meta and footer. */
  location: "India",

  /** Availability line. Set to an empty string to hide. */
  availability: "Open to power electronics R&D roles in Europe",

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
    { id: "twitter", label: "X", href: "https://x.com/Mahesh_Natham" },
    { id: "mail", label: "Email", href: "mailto:maheshnatham22@gmail.com" },
  ] satisfies SocialLink[],

  /** SEO defaults. Keep description under ~155 characters. */
  seo: {
    title: "Durga Mahesh Natham | Power Electronics & EV R&D",
    description:
      "Power electronics hardware, EV charging and embedded control. Durga Mahesh Natham explores AI-assisted design, code review and testing.",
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
  { label: "Industry", href: "/#industry" },
  { label: "Tools", href: "/#tools" },
  { label: "Research", href: "/#research" },
  { label: "About", href: "/#about" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/#contact" },
] as const;

/**
 * About section content.
 * `principles` renders as a numbered list; `tools` feeds the marquee.
 */
export const about = {
  heading: "Power electronics, from design to validation.",
  paragraphs: [
    "I design and test hardware for EV charging and grid-connected power systems. My work takes me from schematics and PCB layout through STM32 firmware, bring-up and bench validation.",
    "I’m exploring how AI can help automate the repetitive parts of that work: setting up simulation sweeps, sorting through test logs and drafting reports from measurements. I want to spend less time on those steps and more time understanding why a design behaves the way it does.",
    "I came to power electronics through a diploma in EEE, a B.Tech, and then an M.Tech at Mahindra University, where I ranked second. Teaching power electronics and autonomous EV labs taught me to explain the decisions behind a design, not just show the finished board.",
    "I’m especially interested in EV powertrain, charging and hardware-in-the-loop roles in Europe.",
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
    { title: "Circuit & PCB design", items: ["Altium Designer", "EasyEDA", "LTspice"] },
    { title: "Modelling & simulation", items: ["MATLAB", "Simulink", "Simscape", "PLECS"] },
    { title: "Embedded development", items: ["STM32CubeIDE", "STM32CubeMonitor", "Embedded C", "ESP32"] },
    { title: "Lab & validation", items: ["LabVIEW", "DOPSoft", "Oscilloscope", "Power analyser", "Hardware-in-the-loop"] },
    { title: "Software development", items: ["VS Code", "Git", "Python", "TypeScript", "Rust"] },
    { title: "AI tools I’m exploring", items: ["ChatGPT", "Codex", "Claude Code", "Gemini"] },
  ],
  /** Path relative to /public. A portrait, ideally 4:5 ratio. Set to undefined to show a plain swatch. */
  portrait: undefined as string | undefined, // e.g. "/images/portrait.jpg"
  /** Short experience timeline. Newest first. */
  experience: [
    { period: "Jul 2025–present", role: "Technical Engineer, Power Electronics R&D", org: "Silov Solutions Pvt Ltd", detail: "EV charging and test hardware from schematic and PCB through bring-up and validation. Modbus and power-line interfaces; specifications and user documentation." },
    { period: "Apr–Jun 2025", role: "R&D Engineer Intern", org: "Silov Solutions", detail: "Built a three-phase bidirectional inverter proof of concept using an STM32 Nucleo and an IGBT stack." },
    { period: "Aug 2023–Apr 2025", role: "Teaching Assistant", org: "Mahindra University · École Centrale School of Engineering", detail: "Ran Power Electronics and Autonomous EV labs and wrote an STM32 timers lab manual." },
  ],
  education: [
    { period: "2023–2025", role: "M.Tech, Autonomous Electric Vehicles", org: "Mahindra University · 2nd rank" },
    { period: "2020–2023", role: "B.Tech, Electrical & Electronics Engineering", org: "Dhanekula Institute of Engineering & Technology" },
    { period: "2017–2020", role: "Diploma, Electrical & Electronics Engineering", org: "Govt. Polytechnic, Vizianagaram" },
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
  doi?: string;
  authors?: string;
  credit?: string;
}

export const research: Publication[] = [
  {
    kind: "paper",
    title: "Hardware-Agnostic Real-Time Control of Grid-Connected Inverters Using a Hybrid Development Methodology",
    venue: "2026 IEEE 6th International Conference on Sustainable Energy and Future Electric Transportation (SEFET), pp. 1–6",
    year: "2026",
    status: "Published",
    credit: "First author",
    authors: "Durga Mahesh Natham, Sreedhar Madichetty, Sriranga Suprabhath Koduru, and Venkata Siva Prasad Machina",
    doi: "10.1109/SEFET69291.2026.11687048",
    link: "https://ieeexplore.ieee.org/document/11687048/",
  },
  {
    kind: "paper",
    title: "An Event-Triggered Dual-Polarity Gate Clamp for GaN HEMT Gate Oscillation Suppression",
    venue: "IEEE Transactions on Power Electronics, vol. 41, no. 9, pp. 14402–14405",
    year: "2026",
    status: "Published",
    credit: "Co-author",
    authors: "Mohan Krishna Banda, Sreedhar Madichetty, Durga Mahesh Natham, and Sriranga Suprabhath Koduru",
    doi: "10.1109/TPEL.2026.3689188",
    link: "https://doi.org/10.1109/TPEL.2026.3689188",
  },
  {
    kind: "patent",
    title: "A Compact Dual-Mode Converter for Dynamic Energy Optimisation",
    venue: "Indian Patent Office · Granted 8 July 2026",
    year: "2026",
    status: "Granted",
  },
  {
    kind: "patent",
    title: "Automated Electric Vehicle Charging with Adaptive Movement Mechanism",
    venue: "Indian Patent Office · Application published",
    year: "2024",
    status: "Published",
  },
];
