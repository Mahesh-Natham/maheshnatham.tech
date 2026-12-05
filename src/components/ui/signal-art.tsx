type Variant = "wave" | "load" | "hil" | "control";

const shapes: Record<Variant, { path: string; secondary: string; label: string }> = {
  wave: {
    path: "M0 160 C70 160 85 52 150 52 S230 270 300 270 S382 52 450 52 S530 270 600 270 S680 160 720 160",
    secondary: "M0 218 C65 285 114 246 160 160 S250 42 300 100 S390 282 450 218 S540 42 600 100 S670 225 720 235",
    label: "AC  /  CONVERSION",
  },
  load: {
    path: "M0 235 H112 V183 H222 V108 H342 V60 H455 V110 H572 V181 H664 V235 H720",
    secondary: "M0 248 C115 248 104 225 178 225 S210 158 286 158 S320 81 390 81 S464 111 500 141 S572 191 620 204 S674 247 720 248",
    label: "DC  /  REGENERATION",
  },
  hil: {
    path: "M0 234 H96 V97 H178 V234 H249 V97 H392 V234 H464 V97 H530 V234 H605 V97 H668 V234 H720",
    secondary: "M0 161 H133 V55 H220 V161 H325 V55 H419 V161 H564 V55 H620 V161 H720",
    label: "HIL  /  EMBEDDED TEST",
  },
  control: {
    path: "M0 255 H78 C136 255 134 69 224 67 C276 66 290 136 336 137 C391 139 403 105 454 105 C507 105 516 118 562 117 H720",
    secondary: "M0 251 H83 V118 H720",
    label: "DSP  /  CLOSED LOOP",
  },
};

export function projectSignal(slug: string): Variant {
  if (slug.includes("load")) return "load";
  if (slug.includes("emulator") || slug.includes("evse")) return "hil";
  if (slug.includes("afe")) return "control";
  return "wave";
}

/** Decorative illustrations. Deliberately not presented as measured data. */
export function SignalArt({ variant = "wave" }: { variant?: Variant }) {
  const { path, secondary, label } = shapes[variant];
  return (
    <div aria-hidden="true" className="signal-art relative isolate h-full min-h-44 overflow-hidden text-[#effaf9]">
      <svg viewBox="0 0 720 320" preserveAspectRatio="none" className="absolute inset-0 h-full w-full px-[6%] pb-[10%] pt-[13%]">
        <path d={secondary} stroke="#86aab5" strokeDasharray="5 8" opacity=".75" fill="none" vectorEffect="non-scaling-stroke" />
        <path d={path} stroke="#65e1c4" strokeWidth="2.2" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 font-mono text-[0.6rem] font-medium tracking-[.1em] text-[#d6e9e8] sm:inset-x-6 sm:text-xs">
        <span>{label}</span>
        <span className="text-[#8dccc3]">ILLUSTRATION</span>
      </div>
    </div>
  );
}
