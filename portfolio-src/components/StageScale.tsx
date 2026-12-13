"use client";
import { useEffect } from "react";

/** Keeps --s in sync so the 1795x1204 Figma stage fits the viewport. */
export default function StageScale() {
  useEffect(() => {
    const frame = new URLSearchParams(window.location.search).get("frame");
    if (frame === "start" || frame === "end") document.documentElement.dataset.frame = frame;
    const set = () => {
      const s = Math.min(window.innerWidth / 1795, window.innerHeight / 1204);
      document.documentElement.style.setProperty("--s", String(s));
    };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  return null;
}
