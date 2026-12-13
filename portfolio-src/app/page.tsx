import SmoothScroll from "@/components/SmoothScroll";
import StageScale from "@/components/StageScale";
import Nav from "@/components/Nav";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <StageScale />
      <Nav />
      <main>
        <Experience />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
