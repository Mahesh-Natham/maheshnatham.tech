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

export interface Project {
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
  /** External link (repo, paper, product page). Optional. */
  link?: string;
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
    title: "10 kW Bidirectional Grid-Connected Inverter",
    summary: "Full-cycle design of a three-phase IGBT inverter with STM32 control, from Altium layout to PR current control on the bench.",
    year: "2024 — 2025",
    role: "Junior Research Fellow, hardware and control",
    client: "Evolve Lab, Mahindra University",
    tags: ["Power electronics", "PCB layout", "PR control", "STM32"],
    // cover: "/images/projects/grid-inverter.jpg",
    tone: "#2b3a4a",
    featured: true,
    body: {
      challenge:
        "The lab needed a research-grade bidirectional inverter that could push and pull power from the grid with low distortion, and that could be reprogrammed quickly as control algorithms evolved. Off-the-shelf units were closed boxes; the platform had to be fully open, from gate drive to firmware.",
      approach:
        "I designed the schematic and multi-layer PCB in Altium with power and signal layers deliberately separated, then designed the gate-drive and current/voltage sensing chains. On the control side I implemented SPWM and a Proportional-Resonant current controller, and tuned the PI loops from phase-margin and crossover-frequency targets rather than trial and error. Firmware was written in Embedded C on STM32, with MATLAB Embedded Coder used to auto-generate control code straight from the Simulink model for rapid iteration. I also wrote custom Modbus master/slave libraries for the control system.",
      outcome:
        "The prototype was assembled, brought up and characterised on the bench with an oscilloscope and power analyser. Systematic loop tuning produced a measurable improvement in THD and transient response over the initial design. The platform became the basis for ongoing research on advanced grid-converter control and led to a conference paper on hardware-agnostic real-time control.",
      highlights: ["10 kW, three-phase, bidirectional", "Multi-layer Altium PCB, IGBT power stage", "PR + PI control tuned by frequency response"],
    },
  },
  {
    slug: "regenerative-electronic-load",
    title: "Regenerative Electronic Load",
    summary: "A test load that returns most of the absorbed power to the grid instead of dissipating it as heat.",
    year: "2025",
    role: "Technical Lead, hardware design and bring-up",
    client: "Silov Solutions",
    tags: ["Grid-tied", "Bidirectional converter", "Altium"],
    // cover: "/images/projects/regen-load.jpg",
    tone: "#7a4a3a",
    body: {
      challenge:
        "Conventional electronic loads burn every watt they absorb, which makes long-duration testing of power supplies and chargers expensive and thermally awkward. The goal was a load that behaves like a resistor to the device under test but sends the energy back to the grid.",
      approach:
        "I owned the schematic and PCB layout and led early bring-up. The architecture pairs a controllable input stage with a grid-tied inverter stage, so absorbed power flows through to the grid with only conversion losses dissipated. Fault isolation during prototype testing was done with an oscilloscope and logic analyser across the gate-drive, sensing and communication sub-circuits.",
      outcome:
        "The prototype reached bring-up and validation, and was presented to faculty at IIT Delhi, IIT Dhanbad and IIT Roorkee. Their feedback was folded into the next design iteration to move the system toward product quality.",
    },
  },
  {
    slug: "ev-emulator-hil",
    title: "EV Emulator — HIL Test Platform",
    summary: "Hardware-in-the-loop emulation of an EV battery and powertrain so on-board chargers can be tested without a vehicle.",
    year: "2025",
    role: "Technical Lead, hardware and embedded control",
    client: "Silov Solutions",
    tags: ["HIL", "CAN", "Modbus", "STM32"],
    // cover: "/images/projects/ev-emulator.jpg",
    tone: "#4a5a48",
    body: {
      challenge:
        "Testing an on-board charger against a real EV is slow, expensive and hard to make repeatable. Charger developers needed something that looks like a vehicle on the connector and on the CAN bus, but can be scripted.",
      approach:
        "I built an HIL emulator around an STM32 running the real-time battery and powertrain model. It reads and emulates BMS data over CAN, and accepts charging commands over Modbus so it can be driven from test software. Circuit design, PCB layout and bring-up were all handled in-house.",
      outcome:
        "The emulator gives a repeatable, scriptable stand-in for an EV, letting charger firmware and hardware be validated on the bench across scenarios that would be impractical with a physical vehicle.",
    },
  },
  {
    slug: "afe-converter",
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
        "The controller met its bandwidth and phase-margin targets in simulation on the first pass, and the loss analysis gave a defensible thermal design for the 10 kW rating.",
      highlights: ["10 kW three-phase AFE", "Analytical PI design, no trial and error", "Loss-based device and heatsink sizing"],
    },
  },
  {
    slug: "evse-prototype",
    title: "EVSE Charging Station Prototype",
    summary: "ESP32-based EV supply equipment with a custom Nextion HMI library and Modbus control and monitoring.",
    year: "2025",
    role: "Hardware, firmware and HMI",
    client: "Silov Solutions",
    tags: ["EVSE", "ESP32", "HMI", "Modbus"],
    // cover: "/images/projects/evse.jpg",
    tone: "#3a3a5a",
    body: {
      challenge:
        "The product needed a compact charging station controller with a touch interface and a way to be monitored and controlled from external software, built quickly enough to iterate with users.",
      approach:
        "I handled circuit design, PCB layout and bring-up on an ESP32 platform. I wrote a custom driver library for the Nextion HMI display and integrated Modbus so the station could be commanded and monitored remotely. Specification sheets and a user manual were prepared alongside the hardware.",
      outcome:
        "A working EVSE prototype with a touch HMI and remote control interface, documented and ready for the next design iteration.",
    },
  },
  {
    slug: "grid-connected-inverter-silov",
    title: "Grid-Connected Inverter",
    summary: "Hardware design and closed-loop controller setup for a commercial grid-tied inverter, validated under controlled conditions.",
    year: "2025",
    role: "Hardware design and control",
    client: "Silov Solutions",
    tags: ["Grid-tied", "Closed-loop control", "Validation"],
    // cover: "/images/projects/gci.jpg",
    tone: "#4a3a5a",
    body: {
      challenge:
        "Move a grid-connected inverter from lab concept toward a product: robust hardware, a stable closed loop, and measured evidence that it behaves under realistic conditions.",
      approach:
        "I contributed to the power and control hardware, set up the closed-loop controller, and supported system-level validation and measurement under controlled conditions. Modbus RTU/TCP and PLC communication interfaces were implemented on the microcontroller so the inverter could be driven from monitoring software, coordinating closely with firmware colleagues.",
      outcome:
        "A validated inverter prototype with a working control loop and an industrial communication interface, plus the documentation set needed for the product programme.",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
