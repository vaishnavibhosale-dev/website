import type { Metadata } from "next";
import { Mrs_Saint_Delafield } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import StageScale from "@/components/StageScale";
import Nav from "@/components/Nav";
import PuppetOfTech from "@/components/PuppetOfTech";

const hand = Mrs_Saint_Delafield({ variable: "--font-hand", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Puppet of Tech | Wearable Art for WOW | Vaishnavi Bhosale",
  description:
    "Puppet of Tech, a work of wearable art by Vaishnavi Bhosale for the World of WearableArt Avant-garde brief: a lantern cage of hand painted bamboo joined with heat shrink tubes, a halter of white cables, and the idea that AI is the new puppeteer.",
};

export default function WowPage() {
  return (
    <SmoothScroll>
      <StageScale />
      <Nav page="project" />
      <main className={hand.variable}>
        <PuppetOfTech />
      </main>
    </SmoothScroll>
  );
}
