import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { About } from "@/components/sections/about";
import { Research } from "@/components/sections/research";
import { Journal } from "@/components/sections/journal";
import { Contact } from "@/components/sections/contact";

/**
 * Home. Sections are ordered as a narrative: who (hero), proof (work),
 * depth (about), credibility (research), voice (journal), action (contact).
 */
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Research />
      <Journal />
      <Contact />
    </>
  );
}
