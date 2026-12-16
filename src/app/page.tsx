import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { Summary } from "@/components/home/summary";
import { Work } from "@/components/home/work";
import { Method } from "@/components/home/method";
import { Research } from "@/components/home/research";
import { About } from "@/components/home/about";
import { Toolkit } from "@/components/home/toolkit";
import { Writing } from "@/components/home/writing";
import { Contact } from "@/components/home/contact";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <Summary />
      <Work />
      <Method />
      <Research />
      <About />
      <Toolkit />
      <Writing />
      <Contact />
    </>
  );
}
