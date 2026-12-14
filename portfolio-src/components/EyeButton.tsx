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
const EYE = 40;
const PUPIL = 12;
const GAP = 4;
const RANGE = 0.9;
const MAX = ((EYE - PUPIL) / 2) * RANGE;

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
    const offsets = [-(EYE + GAP) / 2, (EYE + GAP) / 2]; // each eye's centre from the pair's centre

    const onMove = (e: PointerEvent) => {
      const box = eyes.current?.getBoundingClientRect();
      if (!box) return;
      const mx = e.clientX - (box.left + box.width / 2);
      const my = e.clientY - (box.top + box.height / 2);
      pupils.forEach((p, i) => {
        const dx = mx - offsets[i];
        const dist = Math.hypot(dx, my);
        if (dist === 0) return p.x(0), p.y(0);
        const r = Math.min(dist, MAX);
        p.x((dx / dist) * r);
        p.y((my / dist) * r);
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
