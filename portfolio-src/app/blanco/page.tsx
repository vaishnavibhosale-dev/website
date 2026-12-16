import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import StageScale from "@/components/StageScale";
import Nav from "@/components/Nav";
import Blanco from "@/components/Blanco";

export const metadata: Metadata = {
  title: "Blanco Bespoke & Retail Internship | Vaishnavi Bhosale",
  description:
    "Two months at Blanco, Pune: from the cutting table of a bespoke menswear house to its shop floor. The white shirt collection, the koi motif and collection, store layout, catalogues, visual merchandising and retail operations.",
};

export default function BlancoPage() {
  return (
    <SmoothScroll>
      <StageScale />
      <Nav page="project" />
      <main>
        <Blanco />
      </main>
    </SmoothScroll>
  );
}
