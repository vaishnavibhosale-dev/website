/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect, useRef, useState } from "react";
import { goHome } from "./Nav";
import EyeButton from "./EyeButton";

/** The five projects, in the order a visitor walks through them. One name each, everywhere. */
export const PROJECTS = [
  {
    id: "cosplay",
    href: "/cosplay",
    title: "Lady Macbeth",
    line: "Fashion cosplay: a noblewoman's ambition, from regal dominance to psychological decay.",
    img: "/figma/card-cosplay.webp",
    pos: "50% 30%",
  },
  {
    id: "casa",
    href: "/casa",
    title: "Casa Reimagined",
    line: "A high fashion collection on the details of Casa Batlló that people walk past.",
    img: "/figma/card-casa.webp",
    pos: "50% 30%",
  },
  {
    id: "wow",
    href: "/wow",
    title: "Puppet of Tech",
    line: "Wearable art for World of WearableArt: a bamboo cage and a halter of white cables, on strings.",
    img: "/wow-media/photo-front.webp?v=2",
    pos: "50% 45%",
  },
  {
    id: "showtime",
    href: "/showtime",
    title: "Showtime Secrets",
    line: "Lingerie with Hunkemöller: bold spectacle on stage, intimate layers beneath.",
    img: "/showtime-media/mood-board.webp",
    pos: "50% 50%",
  },
  {
    id: "blanco",
    href: "/blanco",
    title: "Blanco internship",
    line: "Two months at a bespoke menswear house, from the cutting table to the shop floor.",
    img: "/figma/card-blanco.webp",
    pos: "50% 50%",
  },
] as const;

export type ProjectId = (typeof PROJECTS)[number]["id"];

/**
 * The end of a project page: a doorway into the next project, so a visitor can
 * walk through all four without going back to the laptop each time. The previous
 * project, all work and her email sit quietly beside it.
 */
export function NextProject({ current }: { current: ProjectId | "about" }) {
  const i = PROJECTS.findIndex((p) => p.id === current);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const prev = i >= 0 ? PROJECTS[(i + PROJECTS.length - 1) % PROJECTS.length] : null;
  const self = useRef<HTMLElement>(null);
  // while this panel is on screen, the bottom pills step aside so they never sit over it
  useEffect(() => {
    const el = self.current;
    if (!el) return;
    const html = document.documentElement;
    const io = new IntersectionObserver(([e]) => html.toggleAttribute("data-np", e.isIntersecting), {
      rootMargin: "0px 0px -15% 0px",
    });
    io.observe(el);
    return () => {
      io.disconnect();
      html.removeAttribute("data-np");
    };
  }, []);
  return (
    <nav className="next-project" aria-label="More work" ref={self}>
      <a className="np-door" href={next.href}>
        <span className="np-img">
          <img src={next.img} alt="" loading="lazy" style={{ objectPosition: next.pos }} />
        </span>
        <span className="np-text">
          <span className="np-kicker">{i >= 0 ? "Next project" : "Start with"}</span>
          <span className="np-title">{next.title}</span>
          <span className="np-line">{next.line}</span>
          <span className="np-go">Open {next.title}</span>
        </span>
      </a>
      <div className="np-row">
        <div className="np-links">
          {prev && (
            <a href={prev.href} aria-label={`Previous project: ${prev.title}`}>
              <span aria-hidden>←</span> Previous project
            </a>
          )}
          <button type="button" onClick={() => goHome("work")}>
            All work
          </button>
        </div>
        <EyeButton className="in-card np-eye" onClick={() => goHome("contact")}>
          Contact Vaishnavi
        </EyeButton>
      </div>
    </nav>
  );
}

/** The label for a page's bottom pill: where the next tap goes. */
export function nextLabel(labels: string[], current: number, project?: ProjectId) {
  if (current < labels.length - 1) return `Next: ${labels[current + 1]}`;
  if (project) {
    const i = PROJECTS.findIndex((p) => p.id === project);
    return `Next: ${PROJECTS[(i + 1) % PROJECTS.length].title}`;
  }
  return "Next";
}

/**
 * On phones and tablets the chapter dots are hidden, so a small glass button in
 * the bottom-right corner opens the list of chapters instead.
 */
export function ChapterMenu({
  labels,
  current,
  onGo,
}: {
  labels: string[];
  current: number;
  onGo: (i: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <div className="chapter-menu" ref={box} data-open={open || undefined}>
      {open && (
        <ol className="cm-list glass" aria-label="Chapters">
          {labels.map((l, i) => (
            <li key={l}>
              <button
                type="button"
                aria-current={i === current ? "step" : undefined}
                onClick={() => {
                  setOpen(false);
                  onGo(i);
                }}
              >
                {l}
              </button>
            </li>
          ))}
        </ol>
      )}
      <div className="glass cm-btn">
        <button type="button" className="glass-item" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Chapters"}
        </button>
      </div>
    </div>
  );
}
