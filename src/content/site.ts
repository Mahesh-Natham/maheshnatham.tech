/**
 * Facts about Mahesh used across the site. Components read from here and
 * from projects.ts; no personal details are hard-coded elsewhere.
 */

export const site = {
  name: "Durga Mahesh Natham",
  shortName: "Mahesh Natham",
  role: "Power Electronics Engineer",
  currentRole: "Technical Engineer, Power Electronics R&D",
  affiliation: "Silov Solutions Pvt Ltd",
  location: "India",
  timeZone: "Asia/Kolkata",
  availability: "Open to power electronics R&D roles in Europe",
  url: "https://www.maheshnatham.tech",
  email: "maheshnatham22@gmail.com",
  socials: [
    { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/mahesh-natham" },
    { id: "github", label: "GitHub", href: "https://github.com/Mahesh-Natham" },
    { id: "twitter", label: "X", href: "https://x.com/Mahesh_Natham" },
  ] satisfies SocialLink[],
  seo: {
    title: "Durga Mahesh Natham · Power Electronics Engineer",
    description:
      "Inverters, EV charging test hardware and embedded control, designed and brought up on the bench by power electronics engineer Durga Mahesh Natham.",
    keywords: [
      "power electronics engineer",
      "grid-connected inverter",
      "EV charging",
      "hardware-in-the-loop",
      "STM32",
      "PCB design",
      "MATLAB Simulink",
      "Altium Designer",
    ],
    ogImage: "/images/og.png",
  },
} as const;

export type SocialId = "github" | "linkedin" | "twitter";

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
}

/** Primary navigation. Hash links point at sections on the home page. */
export const navigation = [
  { label: "Systems", href: "/#systems" },
  { label: "Research", href: "/#research" },
  { label: "Path", href: "/#path" },
  { label: "Writing", href: "/blog/" },
] as const;

/** How Mahesh works, in three short statements. */
export const method = [
  {
    code: "SIM",
    title: "Simulate before switching",
    body: "Controllers are tuned in Simulink against phase-margin and crossover targets, so the first power-up confirms a model rather than starting a guess.",
  },
  {
    code: "PCB",
    title: "Layout is circuit design",
    body: "Power and signal get their own layers, gate loops stay small and sensing sits away from fast edges. The board is designed, not just routed.",
  },
  {
    code: "LAB",
    title: "Numbers come from the bench",
    body: "Distortion, efficiency and transients are read off a power analyser and scope, and the firmware on the STM32 is written alongside the hardware it drives.",
  },
] as const;

export const profile = {
  portrait: "/images/about/mahesh-at-icpeev.jpg",
  portraitAlt: "Durga Mahesh Natham seated beneath a screen announcing the ICPEEV-2024 conference at Mahindra University.",
  tools: [
    { title: "Circuit and PCB", items: ["Altium Designer", "EasyEDA", "LTspice"] },
    { title: "Modelling", items: ["MATLAB", "Simulink", "Simscape", "PLECS"] },
    { title: "Embedded", items: ["STM32CubeIDE", "STM32CubeMonitor", "Embedded C", "ESP32"] },
    { title: "Lab", items: ["LabVIEW", "DOPSoft", "Oscilloscope", "Power analyser", "Hardware-in-the-loop"] },
    { title: "Software", items: ["VS Code", "Git", "Python", "TypeScript", "Rust"] },
    { title: "AI assistants", items: ["ChatGPT", "Codex", "Claude Code", "Gemini"] },
  ],
  /** Newest first. */
  experience: [
    { period: "Jul 2025 – now", role: "Technical Engineer, Power Electronics R&D", org: "Silov Solutions Pvt Ltd", detail: "Designs EV charging and test hardware from schematic and PCB through bring-up and validation, including Modbus and power-line interfaces, specifications and user documentation." },
    { period: "Apr – Jun 2025", role: "R&D Engineer Intern", org: "Silov Solutions", detail: "Built a proof of concept for a three-phase bidirectional inverter on an STM32 Nucleo driving an IGBT stack." },
    { period: "Aug 2023 – Apr 2025", role: "Teaching Assistant", org: "Mahindra University, École Centrale School of Engineering", detail: "Led the Power Electronics and Autonomous EV labs and wrote the lab manual for STM32 timers." },
  ],
  education: [
    { period: "2023 – 2025", role: "M.Tech, Autonomous Electric Vehicles", org: "Mahindra University", note: "Ranked 2nd" },
    { period: "2020 – 2023", role: "B.Tech, Electrical and Electronics Engineering", org: "Dhanekula Institute of Engineering and Technology" },
    { period: "2017 – 2020", role: "Diploma, Electrical and Electronics Engineering", org: "Government Polytechnic, Vizianagaram" },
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
