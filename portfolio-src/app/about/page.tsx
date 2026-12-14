import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import StageScale from "@/components/StageScale";
import Nav from "@/components/Nav";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About | Vaishnavi Bhosale",
  description: "About Vaishnavi Bhosale: fashion designer, her skills, tools and work experience.",
};

export default function AboutPage() {
  return (
    <SmoothScroll>
      <StageScale />
      <Nav page="about" />
      <main>
        <About />
      </main>
    </SmoothScroll>
  );
}
