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

type Saved = { y: number; h: number };
const KEY = () => "scroll:" + window.location.pathname;

/**
 * Keeps this page's scroll spot in sessionStorage, and on a reload (or
 * Back/Forward) puts the visitor back there. The head script (lib/boot.ts)
 * decides whether to restore and hides the page meanwhile; the jump waits for
 * load and fonts, so the pinned scenes have their final scroll length.
 */
function rememberScroll(l: Lenis) {
  let ready = false; // don't overwrite the saved spot with 0 before it is restored
  let frame = 0;
  const save = () => {
    if (!ready) return;
    try {
      const v: Saved = { y: Math.round(window.scrollY), h: document.documentElement.scrollHeight };
      sessionStorage.setItem(KEY(), JSON.stringify(v));
    } catch {}
  };
  const onScroll = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(save);
  };
  l.on("scroll", onScroll);
  window.addEventListener("pagehide", save);

  const w = window as Window & { __restoreScroll?: Saved };
  const saved = w.__restoreScroll;
  w.__restoreScroll = undefined;
  let timer = 0;
  const done = () => {
    ready = true;
    document.documentElement.removeAttribute("data-restoring");
  };
  if (saved) {
    const jump = () => {
      ScrollTrigger.refresh();
      const h = document.documentElement.scrollHeight;
      // if the page grew or shrank since (another screen size), keep the same share of it
      const y = saved.h && Math.abs(h - saved.h) > 4 ? (saved.y * h) / saved.h : saved.y;
      l.scrollTo(y, { immediate: true, force: true });
      ScrollTrigger.update();
      done();
      save();
    };
    // the pages refresh their scenes on load and once fonts are in; jump after both
    const go = () =>
      Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1500))]).then(() => {
        timer = window.setTimeout(jump, 80);
      });
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
  } else done();

  return () => {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    window.removeEventListener("pagehide", save);
  };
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
    const stopMemory = rememberScroll(l);
    return () => {
      stopMemory();
      gsap.ticker.remove(tick);
      l.destroy();
      instance = null;
    };
  }, []);

  return <>{children}</>;
}
