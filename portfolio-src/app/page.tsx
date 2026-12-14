import SmoothScroll from "@/components/SmoothScroll";
import StageScale from "@/components/StageScale";
import Nav from "@/components/Nav";
import ScrollPill from "@/components/ScrollPill";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <StageScale />
      <Nav />
      <ScrollPill />
      <main>
        <Experience />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
