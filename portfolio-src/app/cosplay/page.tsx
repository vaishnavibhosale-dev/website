import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import StageScale from "@/components/StageScale";
import Nav from "@/components/Nav";
import Cosplay from "@/components/Cosplay";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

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
      <main className={serif.variable}>
        <Cosplay />
      </main>
    </SmoothScroll>
  );
}
