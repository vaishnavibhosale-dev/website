"use client";
import { useEffect } from "react";

/**
 * Sets the scale variables for the two design canvases:
 *  --s  fits the active canvas (1795 x 1204 wide, 450 x 920 tall) to the screen
 *  --ns sizes the glass nav so it stays easy to tap on small screens
 *  --cs scales the wide contact page to the screen's width, so it fills it
 * The same code runs inline in <head> (see layout.tsx) so the first paint is right.
 */
export const SCALE_SCRIPT = `(function(){
var d=document.documentElement,w=window.innerWidth,h=window.innerHeight;
var p=window.matchMedia('(max-aspect-ratio: 11/10)').matches;
var s=p?Math.min(w/450,h/920):Math.min(w/1795,h/1204);
var ns=p?Math.min(1,(w-24)/480):Math.min(1,Math.max(s,0.62));
d.style.setProperty('--s',String(s));d.style.setProperty('--cs',String(Math.min(w/1795,1.25)));d.style.setProperty('--ns',String(ns));
})()`;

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
