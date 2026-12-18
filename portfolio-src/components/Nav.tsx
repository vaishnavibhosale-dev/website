"use client";
import GlassItem from "./GlassItem";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToTarget } from "./SmoothScroll";

/**
 * Opens the home page at one of its parts. A reload of the home page always
 * starts at the top, so the wish is handed over in sessionStorage and the
 * home page jumps there once its scroll scene is measured.
 */
export function goHome(part?: "work" | "contact") {
  try {
    if (part) sessionStorage.setItem("goto", part);
  } catch {}
  window.location.href = "/";
}

/**
 * Jumps to the part of the home page another page asked for (see goHome). The
 * page stays hidden meanwhile (data-goto, set in lib/boot.ts), and is shown only
 * once the jump has landed and the scroll scene has caught up, so the landing
 * page never shows on the way.
 */
export function takeGoto() {
  let part: string | null = null;
  try {
    part = sessionStorage.getItem("goto");
    sessionStorage.removeItem("goto");
  } catch {}
  const html = document.documentElement;
  if (!part) {
    html.removeAttribute("data-goto");
    return;
  }
  const jump = () => {
    try {
      ScrollTrigger.refresh();
      if (part === "work") {
        const end = Number(document.getElementById("home")?.dataset.pinEnd || 0);
        scrollToTarget(end, 0);
      } else scrollToTarget("#contact", 0);
      ScrollTrigger.update();
      // scrubbed scenes ease toward the new spot; finish that at once, out of sight
      ScrollTrigger.getAll().forEach((t) => {
        const tween = t.getTween?.() as unknown as { progress?: (p: number) => void } | undefined;
        if (tween && typeof tween.progress === "function") tween.progress(1);
      });
    } finally {
      requestAnimationFrame(() => requestAnimationFrame(() => html.removeAttribute("data-goto")));
    }
  };
  // the scenes are re-measured on load and once fonts are in; jump after both
  const go = () =>
    Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1500))]).then(() =>
      setTimeout(jump, 60),
    );
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
}

const LINKS = ["Home", "Work", "About", "Contact"] as const;

export default function Nav({ page = "home" }: { page?: "home" | "about" | "project" }) {
  const go = (label: (typeof LINKS)[number]) => {
    if (page === "project") {
      if (label === "About") {
        window.location.href = "/about";
        return;
      }
      if (label === "Home") return goHome();
      return goHome(label === "Work" ? "work" : "contact");
    }
    if (page === "about") {
      if (label === "About") return scrollToTarget(0, 1.6);
      if (label === "Home") return goHome();
      return goHome(label === "Work" ? "work" : "contact");
    }
    if (label === "About") {
      window.location.href = "/about";
      return;
    }
    if (label === "Home") return scrollToTarget(0, 1.6);
    if (label === "Work") {
      // the laptop page is the end of the pinned transition
      const end = Number(document.getElementById("home")?.dataset.pinEnd || 0);
      return scrollToTarget(end || "#work", 2);
    }
    scrollToTarget("#contact", 1.8);
  };
  return (
    <nav className="nav" aria-label="Main">
      <div className="glass">
        {LINKS.map((l) => (
          <GlassItem key={l} onClick={() => go(l)} aria-current={page === "about" && l === "About" ? "page" : undefined}>
            {l}
          </GlassItem>
        ))}
      </div>
    </nav>
  );
}
