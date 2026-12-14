/**
 * ------------------------------------------------------------------
 * PROJECTS
 * ------------------------------------------------------------------
 * Each entry renders as a card on the home page and gets its own
 * detail page at /work/[slug]. Order here is display order.
 *
 * Images live in /public/images/projects. Use a 4:3 cover for the
 * grid. Leave `cover` undefined until you have a real image and the card
 * shows the `tone` colour instead. Set `featured: true` on up to two
 * projects to give them a larger card in the asymmetric grid.
 * ------------------------------------------------------------------
 */

export type ProjectMedia = {
  src: string;
  caption: string;
  evidence: "Bench photo" | "Measured data" | "Simulation" | "Demo" | "Concept diagram";
} & (
  | { kind: "image"; alt: string; width: number; height: number }
  | { kind: "video"; title: string; poster: string; captions?: string }
);

export const projectCategories = [
  { id: "power", title: "Power electronics and research" },
  { id: "industry", title: "Industry R&D" },
  { id: "ev-research", title: "EV navigation research" },
  { id: "software", title: "Software and tools" },
] as const;

export interface Project {
  category: (typeof projectCategories)[number]["id"];
  stage?: "Published research" | "Source available" | "Research in progress";
  /** URL-safe identifier. Also the route: /work/[slug]. */
  slug: string;
  title: string;
  /** One sentence. Shown on the card. */
  summary: string;
  /** Year or range, shown as metadata. */
  year: string;
  /** Your role on the project. */
  role: string;
  /** Client, company or lab. Optional. */
  client?: string;
  /** Short tags, 2 to 4 works best. */
  tags: string[];
  /** Path under /public. Omit while you don't have a real image; the `tone` colour is shown instead. */
  cover?: string;
  /** Solid fallback colour shown while the image loads or if it is missing. */
  tone: string;
  /** Larger card in the grid. */
  featured?: boolean;
  /** Public resources, in display order. */
  resources?: { label: string; href: string }[];
  /** Media cleared for public use. No placeholder entries. */
  media?: ProjectMedia[];
  validation?: "Bench tested" | "Simulation only";
  /** Long-form case study. Rendered on the detail page. */
  body: {
    challenge: string;
    approach: string;
    outcome: string;
    /** Optional highlights. */
    highlights?: string[];
  };
}

export const projects: Project[] = [
  {
    slug: "bidirectional-grid-inverter",
    category: "power",
    title: "10 kW Bidirectional Grid-Connected Inverter",
    summary: "A 10 kW-rated three-phase prototype built to study portable real-time control. The published experiment used a 3 kW load.",
    year: "2024 — 2025",
    role: "M.Tech thesis: hardware and control",
    client: "Mahindra University",
    tags: ["Power electronics", "PCB layout", "PR control", "STM32"],
    cover: "/images/projects/gci-bench-autotransformer.webp",
    tone: "#2b3a4a",
    featured: true,
    validation: "Bench tested",
    resources: [
      { label: "Read the IEEE SEFET paper", href: "https://ieeexplore.ieee.org/document/11687048/" },
      { label: "Browse the early TPGCI code", href: "https://github.com/Mahesh-Natham/TPGCI" },
    ],
    media: [
      {
        kind: "image",
        evidence: "Bench photo",
        src: "/images/projects/gci-bench-autotransformer.webp",
        width: 1500,
        height: 803,
        alt: "Annotated grid-connected inverter bench with a floor-standing autotransformer, inverter stack, LC filter, sensing circuits and oscilloscope.",
        caption: "Grid-connected inverter bench at Mahindra University, with the three-phase autotransformer visible below the bench. The published experiment used a 3 kW load on 10 kW-rated hardware.",
      },
    ],
    body: {
      challenge:
        "The lab needed a research-grade bidirectional inverter that could push and pull power from the grid with low distortion, and that could be reprogrammed quickly as control algorithms evolved. Off-the-shelf units were closed boxes; the platform had to be fully open, from gate drive to firmware.",
      approach:
        "I designed the schematic and multi-layer PCB in Altium with power and signal layers deliberately separated, then designed the gate-drive and current/voltage sensing chains. On the control side I implemented SPWM and a Proportional-Resonant current controller, and tuned the PI loops from phase-margin and crossover-frequency targets rather than trial and error. Firmware was written in Embedded C on STM32, with MATLAB Embedded Coder used to auto-generate control code straight from the Simulink model for rapid iteration. I also wrote custom Modbus master/slave libraries for the control system.",
      outcome:
        "The co-authored IEEE SEFET study reported validation on a 10 kW-rated prototype under a 3 kW experimental load. The 10 kW figure is the hardware rating, not the reported test load.",
      highlights: ["10 kW prototype rating", "3 kW experimental load", "Model-based control and embedded implementation"],
    },
  },
  {
    slug: "regenerative-electronic-load",
    category: "industry",
    title: "Regenerative Electronic Load",
    summary: "A programmable test load designed to return absorbed energy to the grid instead of dissipating it as heat.",
    year: "2025",
    role: "Schematic, PCB layout and bring-up",
    client: "Silov Solutions",
    tags: ["Power electronics", "PCB design", "Bench validation"],
    // cover: "/images/projects/regen-load.jpg",
    tone: "#7a4a3a",
    body: {
      challenge: "Power supplies and converters need a controllable test load during development.",
      approach: "I contributed to schematic design, PCB layout and early prototype bring-up.",
      outcome: "The prototype supported bench testing and informed the next design iteration.",
    },
  },
  {
    slug: "ev-emulator-hil",
    category: "industry",
    title: "EV Emulator — HIL Test Platform",
    summary: "A hardware-in-the-loop platform for repeatable EV charger tests without relying on a physical vehicle.",
    year: "2025",
    role: "Hardware and embedded control",
    client: "Silov Solutions",
    tags: ["HIL", "EV charging", "Embedded hardware"],
    // cover: "/images/projects/ev-emulator.jpg",
    tone: "#4a5a48",
    body: {
      challenge: "Physical vehicle tests can be time-consuming and difficult to repeat.",
      approach: "I worked on embedded hardware and integrated the emulator into a charger test setup.",
      outcome: "The platform supported repeatable bench tests before vehicle-level checks.",
    },
  },
  {
    slug: "afe-converter",
    category: "power",
    title: "Three-Phase Active Front End — 10 kW",
    summary: "PI controller design from phase-margin targets, validated in Simulink, with loss analysis to size switches and heatsink.",
    year: "2024",
    role: "Control design and power stage sizing",
    tags: ["AFE", "Controller design", "MATLAB / Simulink", "Thermal"],
    // cover: "/images/projects/afe.jpg",
    tone: "#8a7a3a",
    featured: true,
    body: {
      challenge:
        "An active front end has to draw clean sinusoidal current from the grid while regulating a stiff DC bus, and the two loops interact. Gains chosen by trial and error tend to be either sluggish or marginally stable.",
      approach:
        "I derived the PI gains analytically from phase-margin and crossover-frequency targets using frequency-response analysis, then validated the closed loop in MATLAB/Simulink before any hardware. In parallel I ran conduction and switching loss calculations to select the switching devices and size the heatsink with margin.",
      outcome:
        "The work established a simulation baseline for the control loops and a loss model for selecting switches and sizing the heatsink. This case study describes simulation and design work, not a reported bench test.",
      highlights: ["10 kW three-phase AFE", "Analytical PI design, no trial and error", "Loss-based device and heatsink sizing"],
    },
  },
  {
    slug: "evse-prototype",
    category: "industry",
    title: "EVSE Charging Station Prototype",
    summary: "An EV charging equipment prototype integrating embedded control, an operator interface, and remote monitoring.",
    year: "2025",
    role: "Hardware, firmware and HMI",
    client: "Silov Solutions",
    tags: ["EVSE", "Embedded control", "Documentation"],
    // cover: "/images/projects/evse.jpg",
    tone: "#3a3a5a",
    body: {
      challenge: "The engineering team needed a practical way to operate and monitor a charger prototype during development.",
      approach: "I contributed to hardware, firmware, the user interface, and operating documentation.",
      outcome: "The prototype brought these functions together for bench evaluation.",
    },
  },
  {
    slug: "pv-array-emulator",
    category: "industry",
    title: "PV Array Emulator",
    summary: "Operator software for reproducing solar-panel behaviour as a repeatable input for inverter and MPPT tests.",
    year: "2025–2026",
    role: "Operator interface and test software",
    client: "Silov Solutions",
    tags: ["PV emulation", "I–V curves", "LabVIEW", "Test equipment"],
    tone: "#4a5a48",
    media: [{
      kind: "image",
      evidence: "Concept diagram",
      src: "/images/projects/pv-emulator-concept.svg",
      width: 900,
      height: 310,
      alt: "A solar profile feeds the programmable DC emulator, which supplies an inverter under test. Measurements return to the operator.",
      caption: "Test workflow: set the PV conditions, run the inverter test, and record the result. The diagram is illustrative, not a measurement.",
    }],
    body: {
      challenge: "Sunlight and temperature vary outdoors, so testing an inverter against the same solar conditions twice can be difficult.",
      approach: "I worked on the operator software for setting PV profiles, viewing current–voltage curves and recording results. The emulator gives the inverter a programmable DC input so tests can exercise repeatable irradiance and temperature scenarios.",
      outcome: "The software supports a repeatable workflow for inverter and maximum power point tracking (MPPT) evaluation. This case study describes the workflow, not measured accuracy or a hardware release.",
      highlights: ["PV profile setup", "I–V curve display", "Test results and data export"],
    },
  },
  {
    slug: "grid-connected-inverter-silov",
    category: "industry",
    title: "Grid-Connected Inverter",
    summary: "Industry R&D on grid-connected conversion hardware and its test setup.",
    year: "2025",
    role: "Hardware design and control",
    client: "Silov Solutions",
    tags: ["Grid-connected", "Converter hardware", "Validation"],
    // cover: "/images/projects/gci.jpg",
    tone: "#4a3a5a",
    body: {
      challenge: "A prototype needs reliable sensing, control and repeatable test procedures before it can move to system evaluation.",
      approach: "I contributed to power and control hardware, closed-loop setup and bench validation.",
      outcome: "The work supported prototype testing and technical documentation.",
    },
  },
  {
    slug: "gan-gate-clamp",
    category: "power",
    stage: "Published research",
    title: "Dual-Polarity Gate Clamp for GaN HEMTs",
    summary: "Co-authored research on suppressing gate-voltage overshoot and undershoot in fast-switching GaN devices.",
    year: "2026",
    role: "Co-author; first author: Mohan Krishna Banda",
    tags: ["GaN", "Gate drive", "Switching transients"],
    tone: "#7a4a3a",
    resources: [{ label: "Read the IEEE Transactions paper", href: "https://doi.org/10.1109/TPEL.2026.3689188" }],
    body: {
      challenge: "Fast switching can produce unwanted positive and negative excursions at the gate of a GaN transistor.",
      approach: "The research team studied a passive, event-triggered clamp that responds to excursions in both polarities.",
      outcome: "The work was published in IEEE Transactions on Power Electronics by Mohan Krishna Banda, Sreedhar Madichetty, Durga Mahesh Natham and Sriranga Suprabhath Koduru. The paper is the source for the circuit and reported results.",
    },
  },
  {
    slug: "tapline",
    category: "software",
    stage: "Source available",
    title: "Tapline",
    summary: "A local tool for inspecting serial and bus traffic during embedded-system bring-up.",
    year: "2026",
    role: "Personal software project",
    tags: ["Python", "Modbus RTU", "CAN", "Embedded debugging"],
    tone: "#4a5a48",
    resources: [{ label: "View Tapline on GitHub", href: "https://github.com/Mahesh-Natham/Tapline-CommunicationDebugger" }],
    body: {
      challenge: "When a controller and display disagree, a raw byte stream makes it hard to connect what changed on screen with what changed on the wire.",
      approach: "Tapline lets you mark an event, inspect the surrounding frames and map changing bytes to fields. Its built-in Modbus demo provides a starting point that needs no hardware.",
      outcome: "The source and demo are available on GitHub. The demo is simulated; it is not a capture from production hardware.",
    },
  },
  {
    slug: "ev-point-to-point-navigation",
    category: "ev-research",
    stage: "Research in progress",
    title: "Point-to-Point Navigation for Electric Vehicles",
    summary: "Research on planning an EV route from origin to destination when battery charge and charging availability constrain the trip.",
    year: "2026–present",
    role: "Research and simulation development",
    tags: ["EV routing", "Route planning", "Charging constraints"],
    tone: "#4a5a48",
    media: [{
      kind: "image",
      evidence: "Concept diagram",
      src: "/images/projects/ev-routing-concept.svg",
      width: 900,
      height: 310,
      alt: "An illustrative origin-to-destination route passes through a charging stop; a separate dashed path shows the unconstrained shortcut.",
      caption: "Concept only: a longer route can be the feasible choice if the shortest path exceeds available battery energy.",
    }],
    body: {
      challenge: "The shortest path to a destination may not be drivable if the available battery energy or charging options make it infeasible.",
      approach: "Earlier waypoint work built a start-to-destination route in LabVIEW. The current research extends the problem to EV route feasibility by considering battery state of charge and charging availability when comparing candidate routes.",
      outcome: "Research and simulation work is in progress. The earlier waypoint prototype and the current routing study are separate; this case study does not claim on-road or vehicle-level validation.",
      highlights: ["Origin-to-destination routing", "Battery and charging constraints", "Simulation-stage research"],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
