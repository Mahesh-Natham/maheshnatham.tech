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
  evidence: "Bench photo" | "Equipment photo" | "Measured data" | "Simulation" | "Software screenshot" | "Design diagram" | "Demo" | "Concept diagram";
} & (
  | { kind: "image"; alt: string; width: number; height: number }
  | { kind: "video"; title: string; poster: string; captions?: string }
);

export const projectCategories = [
  { id: "ev-research", title: "Autonomous electric vehicles" },
  { id: "power", title: "Power electronics and research" },
  { id: "industry", title: "Industry R&D" },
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
  /** Source-grounded project media. Review rights before public publication. */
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
    slug: "ev-point-to-point-navigation",
    category: "ev-research",
    stage: "Research in progress",
    title: "Autonomous Electric Vehicles: Energy-Aware Navigation",
    summary: "I’m developing and testing route planning for autonomous electric vehicles that have to reach their stops without running out of charge.",
    year: "2026–present",
    role: "Research and simulation development",
    tags: ["Autonomous EVs", "Route planning", "Reinforcement learning", "Battery constraints"],
    cover: "/images/projects/ev-platform-overview.webp",
    tone: "#4a5a48",
    media: [
      {
        kind: "image",
        evidence: "Equipment photo",
        src: "/images/projects/ev-platform-overview.webp",
        width: 1440,
        height: 1080,
        alt: "Three-quarter view of the lime-green and charcoal electric vehicle prototype.",
        caption: "Electric vehicle prototype, shown parked. Route-planning results are evaluated separately in simulation.",
      },
      {
        kind: "image",
        evidence: "Equipment photo",
        src: "/images/projects/ev-platform-side.webp",
        width: 1440,
        height: 1080,
        alt: "Side view of the electric vehicle prototype showing its chassis, seat and wheels.",
        caption: "Side profile of the prototype, showing the chassis and driving position.",
      },
      {
        kind: "image",
        evidence: "Equipment photo",
        src: "/images/projects/ev-platform-electronics.webp",
        width: 1440,
        height: 644,
        alt: "Annotated close-up of the vehicle electronics showing the onboard computer, STM32 controller, power conversion and motor drivers.",
        caption: "Onboard electronics, including the Jetson computer, STM32 controller, power distribution, and steering and braking drivers.",
      },
    ],
    body: {
      challenge: "A route that looks shortest on a map may not be feasible once battery state and charging stops are included. The project looks at when an electric vehicle should continue, detour, or recharge.",
      approach: "I’m starting with a small simulated delivery environment. It tracks vehicle position, battery charge and completed stops. A tabular Q-learning baseline explores movement and charging decisions before I add more realistic energy use, charging delays and road conditions.",
      outcome: "The simulation is a starting point for checking route feasibility and comparing policies. This is work in progress, not a claim of on-road autonomous driving or a performance gain.",
      highlights: ["Battery-aware route decisions", "Charging and delivery stops", "Reinforcement-learning baseline"],
    },
  },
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
    tone: "#7a4a3a",
    media: [
      {
        kind: "image",
        evidence: "Concept diagram",
        src: "/images/projects/regenerative-load-power-flow.svg",
        width: 1000,
        height: 380,
        alt: "Block diagram: the device under test supplies power to a programmable load stage, which returns energy to the utility grid.",
        caption: "Simplified energy flow. This diagram explains the regenerative principle; it is not a circuit schematic or a measured efficiency result.",
      },
    ],
    body: {
      challenge: "Power supplies and EV charging converters need a repeatable electrical load during development. At higher power, a conventional load also has to dissipate the absorbed energy as heat.",
      approach: "I worked on the schematic, PCB layout and early bring-up of a programmable regenerative load. The design uses a grid-connected return path so absorbed energy can be fed back to the supply.",
      outcome: "Early bench work informed the next hardware iteration. The diagram explains the design principle; it does not report recovered energy or measured efficiency.",
    },
  },
  {
    slug: "ev-emulator-hil",
    category: "industry",
    title: "EV Emulator",
    summary: "An EV charging workbench pairing a Type 2 charger with a vehicle-side emulator for repeatable tests without a car.",
    year: "2025",
    role: "Hardware and embedded control",
    client: "Silov Solutions",
    tags: ["HIL", "EV charging", "Embedded hardware"],
    cover: "/images/projects/ev-hil-full-workbench.webp",
    tone: "#4a5a48",
    media: [
      {
        kind: "image",
        evidence: "Equipment photo",
        src: "/images/projects/ev-hil-full-workbench.webp",
        width: 1493,
        height: 1120,
        alt: "EV charging and emulator training workbench with the AC Type 2 charger on the left and the vehicle-side emulator on the right.",
        caption: "Training workbench: EVSE controls on the left, vehicle-side emulation on the right. The photo shows the workbench configuration.",
      },
      {
        kind: "image",
        evidence: "Equipment photo",
        src: "/images/projects/ev-hil-workbench-pune.webp",
        width: 920,
        height: 756,
        alt: "Wider front view of the EV charging workbench with the coiled Type 2 cable.",
        caption: "Additional project photo from the Pune folder, showing the workbench form factor and Type 2 charging cable.",
      },
    ],
    body: {
      challenge: "Physical vehicle tests can be time-consuming and difficult to repeat.",
      approach: "I worked on embedded hardware and emulator integration. The workbench brings the EVSE and vehicle side into one setup, with an onboard charger, battery management and an operator interface.",
      outcome: "The platform supports repeatable charging and communication exercises before testing with a vehicle. The photos show the project setup, not an installation or acceptance test.",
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
    cover: "/images/projects/afe-itech-bench.webp",
    tone: "#8a7a3a",
    featured: true,
    media: [
      {
        kind: "image",
        evidence: "Bench photo",
        src: "/images/projects/afe-itech-bench.webp",
        width: 1500,
        height: 929,
        alt: "Three-phase active front end bench with the ITECH electronic load at lower left, converter stack, and oscilloscope.",
        caption: "AFE setup with the ITECH electronic load at lower left. The photo documents the hardware setup; the control results described here are from Simulink.",
      },
      {
        kind: "image",
        evidence: "Concept diagram",
        src: "/images/projects/afe-power-control-overview.svg",
        width: 900,
        height: 370,
        alt: "Simplified active front end diagram separating the power path from voltage and current control.",
        caption: "A simplified view of the grid, filter, active rectifier and regulated DC link, with the PI control loops shown separately. This is not a measured result.",
      },
    ],
    body: {
      challenge:
        "An active front end has to draw clean sinusoidal current from the grid while regulating a stiff DC bus, and the two loops interact. Gains chosen by trial and error tend to be either sluggish or marginally stable.",
      approach:
        "I derived the PI gains analytically from phase-margin and crossover-frequency targets using frequency-response analysis, then validated the closed loop in MATLAB/Simulink before any hardware. In parallel I ran conduction and switching loss calculations to select the switching devices and size the heatsink with margin.",
      outcome:
        "The work established a simulation baseline for the control loops and a loss model for selecting switches and sizing the heatsink. The bench photo shows the AFE setup, but the control validation reported here is from simulation.",
      highlights: ["10 kW three-phase AFE", "Analytical PI design, no trial and error", "Loss-based device and heatsink sizing"],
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
    tags: ["PV emulation", "I–V and P–V curves", "Desktop GUI", "Test equipment"],
    cover: "/images/projects/pv-desktop-operate.webp",
    tone: "#4a5a48",
    media: [
      {
        kind: "image",
        evidence: "Software screenshot",
        src: "/images/projects/pv-desktop-operate.webp",
        width: 1363,
        height: 936,
        alt: "New PV emulator Operate screen with I–V and P–V curves and irradiance and temperature setpoints.",
        caption: "Operate screen in the newer desktop GUI. All readings and curves in this capture are from demo mode, not measured hardware results.",
      },
      {
        kind: "image",
        evidence: "Software screenshot",
        src: "/images/projects/pv-desktop-array.webp",
        width: 1363,
        height: 936,
        alt: "New PV emulator PV Array screen with module parameters, shading controls and curve comparison.",
        caption: "PV Array screen in demo mode: compare modelled curves while adjusting module parameters, series and parallel configuration, and shading.",
      },
    ],
    body: {
      challenge: "Sunlight and temperature vary outdoors, so testing an inverter against the same solar conditions twice can be difficult.",
      approach: "I worked on the desktop operator interface for configuring PV arrays, setting irradiance, temperature and shading, comparing current–voltage and power–voltage curves, and running repeatable profiles. The emulator gives the inverter a programmable DC input for these tests.",
      outcome: "The software supports a repeatable workflow for inverter and maximum power point tracking (MPPT) evaluation. The screenshots show the newer desktop application running in demo mode without hardware connected. They do not establish measured accuracy or release status.",
      highlights: ["Array and shading setup", "I–V and P–V curves", "Test profiles and data export"],
    },
  },
  {
    slug: "hydrogen-system-table",
    category: "industry",
    title: "Hybrid Solar–Hydrogen Energy System",
    summary: "A lab testbed that brings together solar generation, hydrogen production, and hydrogen use for heat or electrical power.",
    year: "2026",
    role: "Silov Solutions team project",
    client: "Silov Solutions",
    tags: ["Solar PV", "Electrolysis", "Fuel cell", "Systems integration"],
    cover: "/images/projects/solar-hydrogen-dhanbad.webp",
    tone: "#4a5a48",
    media: [
      {
        kind: "image",
        evidence: "Equipment photo",
        src: "/images/projects/solar-hydrogen-dhanbad.webp",
        width: 1500,
        height: 675,
        alt: "The solar–hydrogen lab workbench in Dhanbad, with its equipment cabinet and operator station.",
        caption: "The assembled solar–hydrogen workbench photographed during the Dhanbad lab visit.",
      },
      {
        kind: "image",
        evidence: "Equipment photo",
        src: "/images/projects/solar-hydrogen-cabinet.webp",
        width: 1350,
        height: 608,
        alt: "Close view of installed equipment inside the Dhanbad test bench cabinet.",
        caption: "Cabinet detail from the same visit. The photo documents the hardware layout, not measured system performance.",
      },
    ],
    body: {
      challenge: "The goal was to demonstrate how solar energy can be used to produce hydrogen, and how the same hydrogen can then supply electrical or thermal loads.",
      approach: "The design combines solar PV and battery buffering with an electrolyser. The hydrogen is intended for two uses: a fuel cell for electrical generation and a burner for heat. The rolling cabinet brings the equipment and monitoring together.",
      outcome: "The Dhanbad photos document the assembled lab setup. They do not establish measured efficiency, output, or commissioning results.",
      highlights: ["Solar PV and battery buffering", "Hydrogen production by electrolysis", "Fuel-cell power and thermal use"],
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
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
