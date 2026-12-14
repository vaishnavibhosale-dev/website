"use client";
import { useEffect } from "react";
import { SCALE_SCRIPT } from "@/lib/boot";

export default function StageScale() {
  useEffect(() => {
    let lastW = 0;
    let lastH = 0;
    const set = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Phones resize the viewport when the address bar slides; ignore small
      // height-only changes so the layout doesn't twitch while scrolling.
      if (w === lastW && Math.abs(h - lastH) < 150) return;
      lastW = w;
      lastH = h;
      new Function(SCALE_SCRIPT)();
    };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  return null;
}
