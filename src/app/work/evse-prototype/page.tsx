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
    <article className="page-head" style={{ flex: 1, paddingBottom: "var(--section)" }}>
      <div className="wrap">
        <p className="small">Archived project, 2025</p>
        <h1 className="display" style={{ marginTop: "var(--s3)" }}>
          EVSE Charging Station Prototype
        </h1>
        <p className="lead">
          An earlier prototype at Silov Solutions that combined embedded control, an operator interface and remote monitoring for bench evaluation. It is kept here so old links still work, and is no longer part of the project list.
        </p>
        <div className="actions" style={{ marginTop: "var(--s6)" }}>
          <Link href="/work/" className="btn btn-primary">
            See current projects
          </Link>
        </div>
      </div>
    </article>
  );
}
