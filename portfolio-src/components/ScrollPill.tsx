"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassPill } from "./GlassItem";
import { scrollToTarget } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * The one "Scroll for more ;)" glass pill. It stays fixed in the bottom-left
 * corner from the landing page through the laptop page, and fades away as the
 * contact page arrives. Clicking it moves on to the next page.
 */
export default function ScrollPill() {
  const el = useRef<HTMLDivElement>(null);
  const [atWork, setAtWork] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade only: moving the corner box would make GSAP fold its CSS scale into a
      // transform, which then stays at the old layout's size after a resize.
      gsap.from(el.current, { opacity: 0, duration: 0.8, delay: 1.4, ease: "power2.out" });
      // Hide it once the contact page comes up. Measured after the pinned scene
      // above (refreshPriority), so the pin's extra scroll length is counted.
      gsap.to(el.current?.firstElementChild ?? null, {
        autoAlpha: 0,
        y: 16,
        duration: 0.35,
        ease: "power2.in",
        scrollTrigger: {
          trigger: document.getElementById("contact"),
          start: "top 80%",
          toggleActions: "play none none reverse",
          refreshPriority: -1,
        },
      });
    });
    const onScroll = () => {
      const end = Number(document.getElementById("home")?.dataset.pinEnd || 0);
      const work = document.getElementById("work");
      const wTop = work ? work.getBoundingClientRect().top + window.scrollY : Infinity;
      const y = window.scrollY;
      setAtWork(y >= wTop - window.innerHeight * 0.4 ? 2 : end > 0 && y >= end * 0.6 ? 1 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      ctx.revert();
    };
  }, []);

  const next = () => {
    const end = Number(document.getElementById("home")?.dataset.pinEnd || 0);
    const work = document.getElementById("work");
    const wTop = work ? work.getBoundingClientRect().top + window.scrollY : Infinity;
    if (window.scrollY < end - 10) scrollToTarget(end, 1.4);
    else if (window.scrollY < wTop - 10) scrollToTarget("#work", 1.4);
    else scrollToTarget("#contact", 1.6);
  };

  return (
    <div ref={el} className="scroll-pill">
      <GlassPill onClick={next}>{atWork === 2 ? "Next: Contact" : atWork === 1 ? "Next: Work" : "Scroll for more ;)"}</GlassPill>
    </div>
  );
}
