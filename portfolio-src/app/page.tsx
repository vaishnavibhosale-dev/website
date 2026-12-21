import SmoothScroll from "@/components/SmoothScroll";
import StageScale from "@/components/StageScale";
import Nav from "@/components/Nav";
import ScrollPill from "@/components/ScrollPill";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import WorkMap from "@/components/WorkMap";
import { HomeSkills, HomeCta } from "@/components/HomeSkills";

export default function Home() {
  return (
    <SmoothScroll>
      <StageScale />
      <Nav />
      <ScrollPill />
      <main>
        <Experience />
        <WorkMap />
        <HomeSkills />
        <HomeCta />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
