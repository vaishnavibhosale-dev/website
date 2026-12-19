import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import StageScale from "@/components/StageScale";
import Nav from "@/components/Nav";
import Casa from "@/components/Casa";

export const metadata: Metadata = {
  title: "Casa Reimagined | House of Masks and Bones | Vaishnavi Bhosale",
  description:
    "Casa Reimagined by Vaishnavi Bhosale: a collection focusing on the missed details of Casa Batlló. Concept, mood and silhouette, materials, the eleven-look line-up, pattern to garment, and the final garment, House of Masks and Bones.",
};

export default function CasaPage() {
  return (
    <SmoothScroll>
      <StageScale />
      <Nav page="project" />
      <main>
        <Casa />
      </main>
    </SmoothScroll>
  );
}
