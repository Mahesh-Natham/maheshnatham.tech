"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Route-level error boundary with a retry. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="page-head" style={{ flex: 1, paddingBottom: "var(--section)" }}>
      <div className="wrap">
        <p className="small">Something went wrong</p>
        <h1 className="display" style={{ marginTop: "var(--s3)" }}>
          This page didn’t load.
        </h1>
        <p className="lead">Trying again usually fixes it. The home page still works if it doesn’t.</p>
        {error.digest ? <p className="tiny" style={{ marginTop: "var(--s3)" }}>Reference {error.digest}</p> : null}
        <div className="actions" style={{ marginTop: "var(--s6)" }}>
          <button type="button" onClick={reset} className="btn btn-primary">
            Try again
          </button>
          <Link href="/" className="btn btn-quiet">
            Go to the home page
          </Link>
        </div>
      </div>
    </section>
  );
}
