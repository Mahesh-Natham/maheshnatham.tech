import { Clock } from "@/components/site/clock";

const WIDTH = 1200;
const HEIGHT = 300;
const PERIOD = 400;
const AMPLITUDE = 92;

/** A sine trace two screens wide so it can scroll seamlessly. */
function sine(phase: number) {
  const mid = HEIGHT / 2;
  const points: string[] = [];
  for (let x = 0; x <= WIDTH * 2; x += 8) {
    const y = mid - AMPLITUDE * Math.sin((2 * Math.PI * x) / PERIOD + phase);
    points.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`);
  }
  return points.join(" ");
}

const phases = [
  { name: "Va", phase: 0, className: "stroke-volt", width: 2.6 },
  { name: "Vb", phase: (-2 * Math.PI) / 3, className: "stroke-phase-b", width: 1.6 },
  { name: "Vc", phase: (-4 * Math.PI) / 3, className: "stroke-phase-c/70", width: 1.6 },
];

/**
 * Decorative oscilloscope: three phases 120 degrees apart sweeping across a
 * graticule. Pure SVG and CSS, so it renders without JavaScript.
 */
export function Scope() {
  return (
    <div className="tile graticule bg-void" data-spot aria-hidden>
      <div className="relative z-10 flex items-center justify-between border-b border-rule px-5 py-3.5">
        <div className="flex items-center gap-4">
          {phases.map((p) => (
            <span key={p.name} className="readout flex items-center gap-2 text-fg-2">
              <svg viewBox="0 0 16 4" className="h-1 w-4">
                <line x1="0" y1="2" x2="16" y2="2" strokeWidth="4" className={p.className} />
              </svg>
              {p.name}
            </span>
          ))}
        </div>
        <span className="readout hidden text-fg-3 sm:inline">3φ · 120° apart</span>
      </div>

      <div className="relative h-[200px] overflow-hidden sm:h-[260px]">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <line x1="0" y1={HEIGHT / 2} x2={WIDTH} y2={HEIGHT / 2} className="stroke-rule-2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          {phases.map((p) => (
            <g key={p.name} className="trace" style={{ ["--period" as string]: "7s", transformBox: "fill-box"}}>
              <path d={sine(p.phase)} fill="none" className={p.className} strokeWidth={p.width} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            </g>
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-void to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-void to-transparent" />
      </div>

      <div className="relative z-10 grid grid-cols-2 border-t border-rule sm:grid-cols-4">
        {[
          ["Mode", "Grid-tied"],
          ["Control", "PR · STM32"],
          ["Tuning", "Phase margin"],
          ["Local time", null],
        ].map(([label, value], i) => (
          <div key={label} className={`px-5 py-3.5 ${i % 2 ? "border-l border-rule" : ""} ${i === 2 ? "border-t border-rule sm:border-t-0 sm:border-l" : ""} ${i === 3 ? "border-t sm:border-t-0" : ""}`}>
            <p className="readout text-fg-3">{label}</p>
            <p className="mt-1.5 font-mono text-sm text-fg">{value ?? <><Clock /> IST</>}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
