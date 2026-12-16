import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <h1 id="hero-title" className="display intro-in">
          {site.name}
        </h1>
        <p className="lead intro-in" style={{ ["--i" as string]: 1 }}>
          Power electronics engineer. I design inverters, EV charging test rigs and embedded control, then prove them on the bench.
        </p>
        <div className="actions intro-in" style={{ ["--i" as string]: 2 }}>
          <Link href="/#work" className="btn btn-primary">
            See the work
          </Link>
          <Link href="/#contact" className="btn btn-quiet">
            Get in touch
          </Link>
        </div>
      </div>

      <figure className="wrap hero-media intro-in" style={{ ["--i" as string]: 3 }}>
        <div className="bezel open-up">
          <div className="bezel-core ratio-wide">
            <Image
              src="/images/projects/gci-bench-autotransformer.webp"
              alt="Grid-connected inverter bench with a floor-standing autotransformer, inverter stack, LC filter, sensing circuits and oscilloscope."
              fill
              priority
              sizes="(min-width: 1240px) 1188px, 100vw"
              className="cover"
            />
          </div>
        </div>
        <figcaption className="small">
          The 10 kW-rated grid-connected inverter I built for my M.Tech thesis, on the bench at Mahindra University.{" "}
          <Link href="/work/bidirectional-grid-inverter/" className="link">
            Read about it
          </Link>
        </figcaption>
      </figure>
    </section>
  );
}
