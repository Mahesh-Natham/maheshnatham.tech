/**
 * Small line drawings for projects without a photograph. Each one sketches
 * the idea of the project; none of them is measured data.
 */
export function Glyph({ slug }: { slug: string }) {
  const common = "h-full w-full";
  switch (slug) {
    case "regenerative-electronic-load":
      return (
        <svg viewBox="0 0 320 180" className={common} aria-hidden fill="none">
          <rect x="24" y="62" width="74" height="56" rx="10" className="stroke-rule-2" strokeWidth="1.5" />
          <rect x="222" y="62" width="74" height="56" rx="10" className="stroke-volt" strokeWidth="1.5" />
          <text x="61" y="95" textAnchor="middle" className="fill-fg-3 font-mono text-[11px]">DUT</text>
          <text x="259" y="95" textAnchor="middle" className="fill-volt font-mono text-[11px]">GRID</text>
          <path d="M100 78 H218" className="stroke-fg-2" strokeWidth="1.5" strokeDasharray="4 5" />
          <path d="M210 72 L218 78 L210 84" className="stroke-fg-2" strokeWidth="1.5" />
          <path d="M260 120 C260 160, 62 160, 62 122" className="stroke-volt" strokeWidth="1.5" />
          <path d="M56 129 L62 120 L68 129" className="stroke-volt" strokeWidth="1.5" />
          <text x="160" y="152" textAnchor="middle" className="fill-volt font-mono text-[10px]">ENERGY RETURNED</text>
        </svg>
      );
    case "gan-gate-clamp":
      return (
        <svg viewBox="0 0 320 180" className={common} aria-hidden fill="none">
          <line x1="16" y1="132" x2="304" y2="132" className="stroke-rule-2" strokeWidth="1" />
          <line x1="16" y1="60" x2="304" y2="60" className="stroke-rule-2" strokeWidth="1" strokeDasharray="3 5" />
          <path d="M16 132 H70 L78 48 C84 30, 90 84, 96 52 C102 34, 108 74, 114 56 C120 46, 126 66, 132 58 H304" className="stroke-fg-3" strokeWidth="1.5" />
          <path d="M16 132 H70 L78 60 H304" className="stroke-volt" strokeWidth="2.2" />
          <text x="300" y="52" textAnchor="end" className="fill-volt font-mono text-[10px]">CLAMPED</text>
          <text x="300" y="150" textAnchor="end" className="fill-fg-3 font-mono text-[10px]">V_GS</text>
        </svg>
      );
    case "tapline":
      return (
        <svg viewBox="0 0 320 180" className={common} aria-hidden>
          {["01 03 00 6B 00 03 74 17", "01 03 06 02 2B 00 00 00 64", "01 06 00 01 00 03 98 0B", "01 03 00 6B 00 03 74 17"].map((row, i) => (
            <text key={i} x="22" y={46 + i * 30} className={`font-mono text-[13px] ${i === 1 ? "fill-volt" : "fill-fg-3"}`}>
              {`${String(i * 12).padStart(4, "0")}  ${row}`}
            </text>
          ))}
          <rect x="14" y="58" width="292" height="26" rx="5" className="fill-volt/10 stroke-volt/40" strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 180" className={common} aria-hidden fill="none">
          <path d="M0 90 C40 20, 80 20, 120 90 S200 160, 240 90 S300 30, 320 60" className="stroke-volt" strokeWidth="2" />
          <path d="M0 90 H320" className="stroke-rule-2" strokeWidth="1" />
        </svg>
      );
  }
}
