const readings = [
  { value: "10", unit: "kW", label: "Rating of the bidirectional inverter built for my M.Tech thesis" },
  { value: "2", unit: "IEEE", label: "Papers, one as first author at SEFET 2026" },
  { value: "2", unit: "patents", label: "One granted in July 2026, one application published" },
  { value: "2nd", unit: "rank", label: "M.Tech in Autonomous Electric Vehicles, Mahindra University" },
];

/** Four headline figures, read like instrument displays. */
export function Readings() {
  return (
    <section aria-label="Key figures" className="frame mt-16 md:mt-24">
      <ul className="grid grid-cols-2 overflow-hidden rounded-[1.25rem] border border-rule lg:grid-cols-4">
        {readings.map((r, i) => (
          <li
            key={r.label}
            className={`on-view bg-panel/60 p-6 md:p-8 ${i % 2 ? "border-l border-rule" : ""} ${i >= 2 ? "border-t border-rule lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
              <p className="flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-[-0.05em] md:text-6xl">{r.value}</span>
                <span className="readout text-volt">{r.unit}</span>
              </p>
              <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-fg-2">{r.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
