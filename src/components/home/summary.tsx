import { site } from "@/content/site";

const facts = [
  {
    title: "First-author IEEE paper",
    body: "Hardware-agnostic real-time control of grid-connected inverters, IEEE SEFET 2026.",
  },
  {
    title: "Granted Indian patent",
    body: "A compact dual-mode converter for dynamic energy optimisation, granted on 8 July 2026.",
  },
  {
    title: "10 kW inverter, built and tested",
    body: "Board, gate drive, sensing and STM32 control, bench tested under a 3 kW load.",
  },
  {
    title: "M.Tech, ranked 2nd",
    body: "Autonomous Electric Vehicles at Mahindra University, 2023 to 2025.",
  },
];

export function Summary() {
  return (
    <section className="section section-alt" aria-labelledby="summary-title">
      <div className="wrap">
        <h2 id="summary-title" className="sr-only">
          In short
        </h2>
        <p className="statement rv">
          I’m a technical engineer in power electronics R&D at {site.affiliation}.{" "}
          <span className="muted">I take EV charging and test hardware from schematic and PCB through bring-up and validation.</span>
        </p>
        <ul className="facts">
          {facts.map((f, i) => (
            <li key={f.title} className="rv" style={{ ["--i" as string]: i }}>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
