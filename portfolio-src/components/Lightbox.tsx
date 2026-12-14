"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { lockScroll } from "./SmoothScroll";

export type Shot = {
  src: string;
  alt: string;
  caption?: string;
  /** shown on cream paper (line-up looks, cut-outs) */
  paper?: boolean;
  /** shown on the project's dark red */
  dark?: boolean;
  /** a tech-pack sheet: opens zoomable */
  sheet?: boolean;
  /** a very wide image: scrolls sideways at full height */
  pan?: boolean;
};

/** Full-screen viewer: arrows, keys and swipes move through the set; sheets zoom on click. */
export default function Lightbox({ shots, start, onClose }: { shots: Shot[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const [zoom, setZoom] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const shot = shots[i];
  const many = shots.length > 1;

  const go = (d: number) => {
    setZoom(false);
    setI((v) => (v + d + shots.length) % shots.length);
  };

  useEffect(() => {
    lockScroll(true);
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    gsap.fromTo(panel.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
    return () => {
      lockScroll(false);
      prev?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (!img.current) return;
    gsap.fromTo(img.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
  }, [i]);

  const close = () => gsap.to(panel.current, { opacity: 0, duration: 0.22, ease: "power2.in", onComplete: onClose });

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight" && many) go(1);
    else if (e.key === "ArrowLeft" && many) go(-1);
  };

  // Zoomed sheets follow the mouse; on touch they scroll natively.
  const pan = (e: React.PointerEvent) => {
    if (!zoom || e.pointerType !== "mouse" || !stage.current) return;
    const s = stage.current;
    const r = s.getBoundingClientRect();
    s.scrollLeft = ((e.clientX - r.left) / r.width) * (s.scrollWidth - s.clientWidth);
    s.scrollTop = ((e.clientY - r.top) / r.height) * (s.scrollHeight - s.clientHeight);
  };

  return (
    <div
      ref={panel}
      className={`lb ${shot.paper ? "paper" : ""} ${shot.dark ? "dark" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={shot.caption || shot.alt}
      tabIndex={-1}
      onKeyDown={onKey}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const t = touch.current;
        touch.current = null;
        if (!t || zoom || shot.pan || !many) return;
        const dx = e.changedTouches[0].clientX - t.x;
        const dy = e.changedTouches[0].clientY - t.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1);
      }}
    >
      <div
        ref={stage}
        className={`lb-stage ${zoom ? "zoom" : ""} ${shot.pan ? "pan" : ""}`}
        onPointerMove={pan}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={img}
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          className={shot.sheet ? "zoomable" : ""}
          onClick={() => shot.sheet && setZoom((z) => !z)}
          draggable={false}
        />
      </div>
      <div className="lb-bar">
        <p>
          {shot.caption}
          {shot.sheet && <span className="lb-tip">{zoom ? " · click to fit" : " · click to zoom"}</span>}
        </p>
        {many && (
          <span className="lb-count">
            {String(i + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
          </span>
        )}
      </div>
      {many && (
        <>
          <button className="lb-arrow prev" onClick={() => go(-1)} aria-label="Previous">
            <svg viewBox="0 0 24 24" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button className="lb-arrow next" onClick={() => go(1)} aria-label="Next">
            <svg viewBox="0 0 24 24" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </>
      )}
      <button className="lb-close" onClick={close} aria-label="Close">
        <svg viewBox="0 0 24 24" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </div>
  );
}
