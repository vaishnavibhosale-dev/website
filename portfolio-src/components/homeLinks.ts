"use client";
import { scrollToTarget } from "./SmoothScroll";

/** Scrolls the home page down to the contact page. */
export function goHomeContact() {
  scrollToTarget("#contact", 1.4);
}
