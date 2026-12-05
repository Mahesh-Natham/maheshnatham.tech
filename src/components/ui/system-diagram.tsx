type System = "afe" | "inverter";

const data = {
  afe: {
    label: "02 / ACTIVE FRONT END",
    caption: "Conceptual diagram: a grid input feeds a controlled rectifier and regulated DC link.",
    nodes: [["Grid", "AC input"], ["Control", "PI loops"], ["DC link", "Regulated output"]],
  },
  inverter: {
    label: "01 / GRID-CONNECTED INVERTER",
    caption: "Conceptual diagram: model-based control is implemented on embedded hardware and tested on the bench.",
    nodes: [["Model", "MATLAB / Simulink"], ["Implement", "Embedded control"], ["Validate", "Inverter bench"]],
  },
} as const;

export function SystemDiagram({ type }: { type: System }) {
  const item = data[type];
  return (
    <figure className="system-diagram rounded-xl border border-line px-4 py-5 sm:px-5 sm:py-6" aria-label={item.caption}>
      <span className="font-mono text-[0.65rem] font-medium tracking-widest text-[#a8eada]">{item.label}</span>
      <ol aria-hidden="true" className="mt-5 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-1.5 sm:gap-2.5">
        {item.nodes.map(([name, sub], i) => (
          <li key={name} className="contents">
            {i > 0 && <span className="self-center text-sm text-[#79cfc1]">›</span>}
            <div className="min-w-0 rounded-md border border-[#5f938b] bg-[#152e33] px-1.5 py-3 text-center sm:px-2">
              <span className="block text-xs font-semibold text-[#effaf9] sm:text-sm">{name}</span>
              <span className="mt-1 block text-[0.625rem] leading-tight text-[#c6ded9] sm:text-xs">{sub}</span>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 font-mono text-[0.65rem] tracking-wide text-[#a8c5c2]" aria-hidden="true">SYSTEM OVERVIEW · ILLUSTRATIVE</p>
    </figure>
  );
}
