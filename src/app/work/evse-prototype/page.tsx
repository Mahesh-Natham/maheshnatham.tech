import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EVSE Charging Station Prototype (archive)",
  description: "An archived portfolio entry for a 2025 EVSE charging station prototype.",
  alternates: { canonical: "/work/evse-prototype/" },
  robots: { index: false, follow: true },
};

export default function EvseArchive() {
  return (
    <article className="container-x pb-24 pt-28 md:pt-36">
      <p className="eyebrow text-accent">Project archive · 2025</p>
      <h1 className="mt-4 max-w-3xl text-4xl leading-tight md:text-6xl">EVSE Charging Station Prototype</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
        An earlier Silov Solutions prototype brought embedded control, an operator interface and remote monitoring together for bench evaluation. This entry is no longer featured in the project catalogue.
      </p>
      <Link href="/work/" className="link-draw mt-7 inline-flex text-sm font-semibold text-accent">Browse current projects</Link>
    </article>
  );
}
