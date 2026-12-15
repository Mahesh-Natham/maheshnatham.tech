"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Route-level error boundary with a retry. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="frame flex flex-1 flex-col justify-center py-40">
      <p className="readout text-volt">Fault</p>
      <h1 className="mt-6 max-w-3xl text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] tracking-[-0.05em]">This page tripped while loading.</h1>
      <p className="mt-6 max-w-md text-lg text-fg-2">Trying again usually clears it. If not, the home page still works.</p>
      {error.digest ? <p className="readout mt-4 text-fg-3">Reference {error.digest}</p> : null}
      <div className="mt-10 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="rounded-full bg-volt px-6 py-3.5 font-semibold text-void transition-colors hover:bg-volt-2">
          Try again
        </button>
        <Link href="/" className="rounded-full border border-rule-2 px-6 py-3.5 font-semibold text-fg transition-colors hover:bg-panel-2">
          Home page
        </Link>
      </div>
    </div>
  );
}
