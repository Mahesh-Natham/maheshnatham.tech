import type { Metadata } from "next";
import { Intro } from "@/components/home/intro";
import { Readings } from "@/components/home/readings";
import { Systems } from "@/components/home/systems";
import { Method } from "@/components/home/method";
import { Research } from "@/components/home/research";
import { Path } from "@/components/home/path";
import { Toolkit } from "@/components/home/toolkit";
import { Writing } from "@/components/home/writing";
import { Reach } from "@/components/home/reach";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Intro />
      <Readings />
      <Systems />
      <Method />
      <Research />
      <Path />
      <Toolkit />
      <Writing />
      <Reach />
    </>
  );
}
