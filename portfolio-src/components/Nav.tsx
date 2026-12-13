"use client";
import GlassItem from "./GlassItem";
import { scrollToTarget } from "./SmoothScroll";

// Home, Work, About and Connect will become their own pages later.
// For now each one scrolls to its part of this page.
const LINKS = [
  { label: "Home", target: "#home" },
  { label: "Work", target: "#work" },
  { label: "About", target: "#work" },
  { label: "Contact", target: "#contact" },
];

export default function Nav() {
  const go = (target: string) => {
    if (target === "#home") return scrollToTarget(0, 1.6);
    if (target === "#work") {
      // the laptop page is the end of the pinned transition
      const st = document.querySelector<HTMLElement>("#home");
      const end = st ? Number(st.dataset.pinEnd || 0) : 0;
      return scrollToTarget(end || target, 2);
    }
    scrollToTarget(target, 1.8);
  };
  return (
    <nav className="nav" aria-label="Main">
      <div className="glass">
        {LINKS.map((l) => (
          <GlassItem key={l.label} onClick={() => go(l.target)}>
            {l.label}
          </GlassItem>
        ))}
      </div>
    </nav>
  );
}
