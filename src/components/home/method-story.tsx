"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface StoryStep {
  id: string;
  title: string;
  body: string;
  image?: { src: string; alt: string; caption: string; project: string; slug: string; diagram: boolean };
}

function Picture({ image, sizes }: { image: NonNullable<StoryStep["image"]>; sizes: string }) {
  return (
    <div className="bezel">
      <div className={`bezel-core ratio-4x3 ${image.diagram ? "light-stage" : ""}`}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} className={image.diagram ? "contain" : "cover"} />
      </div>
    </div>
  );
}

function Caption({ image }: { image: NonNullable<StoryStep["image"]> }) {
  return (
    <figcaption className="caption">
      <b>
        <Link href={`/work/${image.slug}/`}>{image.project}.</Link>
      </b>{" "}
      {image.caption}
    </figcaption>
  );
}

/** Sticky picture on the left that changes as each step scrolls past on the right. */
export function MethodStory({ steps }: { steps: StoryStep[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="story">
      <div className="story-media" aria-hidden>
        <div className="story-stage">
          {steps.map((s, i) =>
            s.image ? (
              <figure key={s.id} data-active={i === active}>
                <Picture image={s.image} sizes="(min-width: 1069px) 680px, 0px" />
              </figure>
            ) : null,
          )}
        </div>
        <p className="caption story-caption">
          {steps[active]?.image ? (
            <>
              <b>{steps[active].image!.project}.</b> {steps[active].image!.caption}
            </>
          ) : null}
        </p>
      </div>

      <ol className="story-steps">
        {steps.map((s, i) => (
          <li
            key={s.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
            data-active={i === active}
            className="story-step"
          >
            <h3>{s.title}</h3>
            <p className="lead">{s.body}</p>
            {s.image ? (
              <figure className="story-step-media">
                <Picture image={s.image} sizes="(max-width: 1068px) 100vw, 0px" />
                <Caption image={s.image} />
              </figure>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
