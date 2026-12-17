import type { Metadata } from "next";
import { IM_Fell_English, IM_Fell_English_SC, Reenie_Beanie } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import StageScale from "@/components/StageScale";
import Nav from "@/components/Nav";
import Cosplay from "@/components/Cosplay";

// The Fell types: 17th-century English printing, the age of the First Folio.
const fell = IM_Fell_English({ variable: "--font-fell", weight: "400", style: ["normal", "italic"], subsets: ["latin"] });
const fellSC = IM_Fell_English_SC({ variable: "--font-fell-sc", weight: "400", subsets: ["latin"] });
// The stage manager's pencil.
const pencil = Reenie_Beanie({ variable: "--font-pencil", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lady Macbeth | Fashion Cosplay | Vaishnavi Bhosale",
  description:
    "Lady Macbeth, a fashion cosplay collection by Vaishnavi Bhosale: concept, mood board, draping, ideation, final line-up, tech pack, process and the final garment.",
};

export default function CosplayPage() {
  return (
    <SmoothScroll>
      <StageScale />
      <Nav page="project" />
      <main className={`${fell.variable} ${fellSC.variable} ${pencil.variable}`}>
        <Cosplay />
      </main>
    </SmoothScroll>
  );
}
