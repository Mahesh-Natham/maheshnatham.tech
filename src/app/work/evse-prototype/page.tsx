import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EVSE Charging Station Prototype (archive)",
  description: "An archived entry for a 2025 EVSE charging station prototype.",
  alternates: { canonical: "/work/evse-prototype/" },
  robots: { index: false, follow: true },
};

export default function EvseArchive() {
  return (
    <article className="frame flex flex-1 flex-col justify-center pb-28 pt-32 md:pt-44">
      <p className="readout text-fg-3">Archive · 2025</p>
      <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] tracking-[-0.05em]">EVSE Charging Station Prototype</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-2">
        An earlier prototype at Silov Solutions that combined embedded control, an operator interface and remote monitoring for bench evaluation. It is kept here so old links still work, and is no longer part of the project list.
      </p>
      <Link href="/work/" className="mt-10 w-fit rounded-full border border-rule-2 px-6 py-3.5 font-semibold text-fg transition-colors hover:border-volt hover:text-volt">
        See current projects
      </Link>
    </article>
  );
}
