"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

/**
 * Route-level error boundary. Catches render errors in any page and offers
 * a retry. Logs to the console; wire `console.error` to your error
 * reporting service (Sentry etc.) if you add one.
 */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-x flex flex-1 flex-col items-start justify-center py-40">
      <p className="eyebrow mb-5">Something went wrong</p>
      <h1 className="max-w-2xl text-5xl leading-[1.02] md:text-7xl">The page hit a snag while rendering.</h1>
      <p className="mt-6 max-w-md text-lg text-ink-2">
        This is on us, not you. Try again, and if it keeps happening, the home page still works.
      </p>
      {error.digest ? <p className="mt-4 font-mono text-xs text-ink-3">Reference: {error.digest}</p> : null}
      <div className="mt-10 flex gap-3">
        <Button onClick={reset}>Try again</Button>
        <Button href="/" variant="outline">
          Go home
        </Button>
      </div>
    </div>
  );
}
