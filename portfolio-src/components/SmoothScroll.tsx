"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let instance: Lenis | null = null;

/** Smooth-scroll to a y position or a selector; falls back to native scrolling. */
export function scrollToTarget(target: number | string, duration = 1.8) {
  if (instance) return instance.scrollTo(target, duration > 0 ? { duration } : { immediate: true, force: true });
  const top = typeof target === "number" ? target : document.querySelector<HTMLElement>(target)?.offsetTop ?? 0;
  window.scrollTo({ top, behavior: duration > 0 ? "smooth" : "auto" });
}

/** Stops page scrolling while an overlay (like the image viewer) is open. */
export function lockScroll(on: boolean) {
  if (on) instance?.stop();
  else instance?.start();
  document.documentElement.style.overflow = on ? "hidden" : "";
}

/** Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const l = new Lenis({ lerp: reduce ? 1 : 0.085, wheelMultiplier: 0.9, smoothWheel: !reduce });
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    instance = l;
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      instance = null;
    };
  }, []);

  return <>{children}</>;
}
