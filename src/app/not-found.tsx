import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-x flex flex-1 flex-col items-start justify-center py-40">
      <p className="eyebrow mb-5">404</p>
      <h1 className="max-w-2xl text-5xl leading-[1.02] md:text-7xl">This page has wandered off the grid.</h1>
      <p className="mt-6 max-w-md text-lg text-ink-2">The link may be old, or the page may have moved. Either way, the front page is a good place to start.</p>
      <Button href="/" className="mt-10">
        Back to home
      </Button>
    </div>
  );
}
