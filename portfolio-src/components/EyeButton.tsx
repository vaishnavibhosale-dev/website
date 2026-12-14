"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { ButtonHTMLAttributes } from "react";

/**
 * Port of the Framer "Eye Follow Button" (with its FollowEyes component), made
 * cream to match the site: a pill with the label and two eyes whose pupils
 * follow the pointer. Same defaults as the Framer version: 40px eyes, 4px gap,
 * 12px pupils, 90% range, a critically damped spring (stiffness 100, damping
 * 20; matched here with a short power3 ease), no blinking.
 */
const RANGE = 0.9;

export default function EyeButton({ children, className = "", ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  const eyes = useRef<HTMLSpanElement>(null);
  const left = useRef<HTMLSpanElement>(null);
  const right = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // eyes stay centred
    const pupils = [left.current, right.current].map((el) => ({
      x: gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" }),
    }));
    // Sizes are read from the page, so the same button works at any size.
    const onMove = (e: PointerEvent) => {
      [left.current, right.current].forEach((pupil, i) => {
        const eye = pupil?.parentElement;
        if (!pupil || !eye) return;
        const box = eye.getBoundingClientRect();
        if (!box.width) return;
        const max = ((box.width - pupil.offsetWidth) / 2) * RANGE;
        const dx = e.clientX - (box.left + box.width / 2);
        const dy = e.clientY - (box.top + box.height / 2);
        const dist = Math.hypot(dx, dy);
        if (dist === 0) return pupils[i].x(0), pupils[i].y(0);
        const r = Math.min(dist, max);
        pupils[i].x((dx / dist) * r);
        pupils[i].y((dy / dist) * r);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
    };
  }, []);

  return (
    <button className={`eye-button ${className}`} {...rest}>
      <span className="eye-button-label">{children}</span>
      <span ref={eyes} className="eye-pair" aria-hidden>
        <span className="eye">
          <span ref={left} className="pupil" />
        </span>
        <span className="eye">
          <span ref={right} className="pupil" />
        </span>
      </span>
    </button>
  );
}
