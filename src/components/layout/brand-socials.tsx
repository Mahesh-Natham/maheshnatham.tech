"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { SocialIcon } from "@/components/ui/social-icon";
import { site } from "@/content/site";

export function BrandSocials() {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [heldByFocus, setHeldByFocus] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const visible = hovered || pinned || heldByFocus;

  return (
    <div
      className="relative flex h-11 shrink-0 items-center"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPinned(false);
          setHeldByFocus(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !visible) return;
        event.stopPropagation();
        setPinned(false);
        setHovered(false);
        setHeldByFocus(false);
        button.current?.focus();
      }}
    >
      <Link href="/" className="rounded-sm font-serif text-base tracking-tight outline-offset-4 hover:text-accent sm:text-lg">
        {site.shortName}
      </Link>
      <button
        ref={button}
        type="button"
        aria-label="Social links"
        aria-expanded={visible}
        aria-controls="brand-socials"
        onClick={() => {
          if (pinned) {
            setPinned(false);
            setHovered(false);
          } else {
            setPinned(true);
          }
        }}
        className="group inline-flex size-9 shrink-0 items-center justify-center rounded-full outline-offset-2 hover:bg-paper-2 focus-visible:bg-paper-2"
      >
        <span aria-hidden className="size-1.5 rounded-full bg-accent transition-transform group-hover:scale-150 motion-reduce:transition-none" />
      </button>
      <ul
        hidden={!visible}
        id="brand-socials"
        aria-label="Find Mahesh online"
        onFocus={() => setHeldByFocus(true)}
        className="absolute left-0 top-full z-10 [display:flex] items-center gap-1 rounded-xl border border-line bg-paper p-1 shadow-sm [&[hidden]]:hidden lg:left-full lg:top-1/2 lg:-translate-y-1/2"
      >
        {site.socials.map((social) => (
          <li key={social.id}>
            <a
              href={social.href}
              title={social.label}
              aria-label={social.label}
              onClick={() => { setPinned(false); setHeldByFocus(false); setHovered(false); }}
              className="inline-flex size-11 items-center justify-center rounded-lg text-ink-2 outline-offset-1 hover:bg-paper-2 hover:text-accent focus-visible:bg-paper-2 lg:size-8"
            >
              <SocialIcon id={social.id} size={17} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
