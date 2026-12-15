import Link from "next/link";

export default function NotFound() {
  return (
    <div className="frame graticule flex flex-1 flex-col justify-center py-40">
      <p className="readout text-volt">Error 404 · No signal</p>
      <h1 className="mt-6 max-w-3xl text-[clamp(2.6rem,7vw,6rem)] leading-[0.95] tracking-[-0.05em]">
        Nothing is connected <span className="text-fg-3">at this address.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-fg-2">The link may be out of date. The home page lists everything that is here.</p>
      <Link href="/" className="mt-10 w-fit rounded-full bg-volt px-6 py-3.5 font-semibold text-void transition-colors hover:bg-volt-2">
        Go to the home page
      </Link>
    </div>
  );
}
