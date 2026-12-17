import type { Metadata } from "next";
import { Limelight, Cormorant_Garamond } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import StageScale from "@/components/StageScale";
import Nav from "@/components/Nav";
import Showtime from "@/components/Showtime";

const display = Limelight({ variable: "--font-show", weight: "400", subsets: ["latin"] });
const serif = Cormorant_Garamond({ variable: "--font-lind", weight: ["400", "500", "600"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Showtime Secrets | Lingerie Collection | Vaishnavi Bhosale",
  description:
    "Showtime Secrets, a lingerie collection by Vaishnavi Bhosale with hunkemöller: circus spectacle on stage against intimate, hidden layers beneath. Concept, mood, the seven-look line-up, and every look front, back and in detail.",
};

export default function ShowtimePage() {
  return (
    <SmoothScroll>
      <StageScale />
      <Nav page="project" />
      <main className={`${display.variable} ${serif.variable}`}>
        <Showtime />
      </main>
    </SmoothScroll>
  );
}
