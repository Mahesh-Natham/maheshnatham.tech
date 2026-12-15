import type { Project } from "@/content/projects";

/** Short display names for project categories. */
export const categoryLabel: Record<Project["category"], string> = {
  "ev-research": "EV research",
  power: "Power electronics",
  industry: "Industry R&D",
  software: "Software",
};

/** One-line pitches written for the home page tiles. Facts match projects.ts. */
export const pitch: Record<string, string> = {
  "bidirectional-grid-inverter":
    "Three-phase and 10 kW-rated, with an Altium board and PR current control on STM32. Bench tested under a 3 kW load and published at IEEE SEFET.",
  "ev-point-to-point-navigation": "Route planning that keeps an autonomous EV's battery charge in every decision. Simulation work in progress.",
  "afe-converter": "A 10 kW active front end with PI gains derived from phase margin, checked in Simulink, and switches sized from a loss model.",
  "ev-emulator-hil": "A Type 2 charger paired with a vehicle-side emulator, so charging tests can be repeated without a car.",
  "pv-array-emulator": "Operator software that reproduces solar-panel I–V behaviour as a repeatable input for inverter and MPPT tests.",
  "hydrogen-system-table": "Solar generation, hydrogen production and hydrogen use on one lab testbed. A team project at Silov Solutions.",
  "regenerative-electronic-load": "A programmable test load that sends absorbed energy back to the grid instead of turning it into heat.",
  "gan-gate-clamp": "An event-triggered clamp that suppresses gate oscillation in GaN transistors. Co-authored in IEEE Transactions on Power Electronics.",
  tapline: "A local tool for reading serial and bus traffic during embedded bring-up. The source is on GitHub.",
  "grid-connected-inverter-silov": "Grid-connected conversion hardware and the test setup around it, built for industry R&D.",
};
