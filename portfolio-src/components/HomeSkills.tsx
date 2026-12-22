"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { goHomeContact } from "./homeLinks";

const ICON: Record<string, string> = {
  pen: "M4 20l4-1L19 8l-3-3L5 16z M14 7l3 3",
  bulb: "M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z",
  search: "M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z M15.5 15.5L21 21",
  swatch: "M4 4h7v16H4z M11 8l6-3 3 7-9 5",
  drape: "M5 3h14 M7 3c0 7-3 11-3 18h16c0-7-3-11-3-18",
  cut: "M5 19L19 5 M8 5l11 11 M6 15.8a2.2 2.2 0 1 0 0 4.4a2.2 2.2 0 1 0 0-4.4z M18 15.8a2.2 2.2 0 1 0 0 4.4a2.2 2.2 0 1 0 0-4.4z",
  needle: "M4 20L18 6 M16 4.5a2 2 0 1 1 3.5 3.5 M4 20c3-1 5-4 4-7",
  doc: "M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7 M9 16h7",
};

/** Her skills, from the About page. Each one points at a page of her own work that shows it. */
type Skill = { i: string; t: string; d: string; img: string; alt: string; from: string; href: string; fill?: boolean };
const LEFT: Skill[] = [
  { i: "pen", t: "Fashion illustration", d: "Collections drawn out by hand", img: "/showtime-media/look-1.webp?v=3", alt: "Look 1 from Showtime Secrets, drawn by hand", from: "Showtime Secrets", href: "/showtime" },
  { i: "bulb", t: "Concept development", d: "A clear idea behind every look", img: "/showtime-media/concept-board.webp", alt: "Concept board for Showtime Secrets", from: "Showtime Secrets", href: "/showtime", fill: true },
  { i: "search", t: "Research and trends", d: "Trend analysis and styling", img: "/casa-media/mood.webp", alt: "Mood board for Casa Reimagined", from: "Casa Reimagined", href: "/casa", fill: true },
  { i: "swatch", t: "Material exploration", d: "Fabrics and surface embellishment", img: "/casa-media/lace.webp", alt: "Crystal lace and extracted fabric swatches", from: "Casa Reimagined", href: "/casa", fill: true },
];
const RIGHT: Skill[] = [
  { i: "drape", t: "Draping", d: "Shaping fabric on the form", img: "/casa-media/process.webp", alt: "Casa Reimagined pieces draped on the form", from: "Casa Reimagined", href: "/casa", fill: true },
  { i: "cut", t: "Pattern making", d: "From block to final pattern", img: "/blanco-media/flats.webp", alt: "Shirt patterns and flats from the Blanco internship", from: "Blanco internship", href: "/blanco", fill: true },
  { i: "needle", t: "Garment construction", d: "Toiles through to the finished piece", img: "/casa-media/garment.webp", alt: "The finished Casa Reimagined garment", from: "Casa Reimagined", href: "/casa" },
  { i: "doc", t: "Technical flats and tech packs", d: "Ready for sampling", img: "/casa-media/flats.webp", alt: "Annotated technical flats for Casa Reimagined", from: "Casa Reimagined", href: "/casa" },
];
const ALL = [...LEFT, ...RIGHT];

function List({ items, side, at, pick }: { items: Skill[]; side: "l" | "r"; at: number; pick: (n: number) => void }) {
  const base = side === "l" ? 0 : LEFT.length;
  return (
    <ul className={`hs-list ${side}`}>
      {items.map((s, k) => (
        <li key={s.t}>
          <button
            type="button"
            aria-pressed={at === base + k}
            data-on={at === base + k ? "" : undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && pick(base + k)}
            onFocus={() => pick(base + k)}
            onClick={() => pick(base + k)}
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d={ICON[s.i]} />
            </svg>
            <b>{s.t}</b>
            <span>{s.d}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function HomeSkills() {
  const [at, setAt] = useState(0);
  const touched = useRef(false);
  const root = useRef<HTMLElement>(null);
  const pick = (n: number) => {
    touched.current = true;
    setAt(n);
  };

  // While the section is on screen and nobody has picked a skill, step through them slowly.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting)
        timer = window.setInterval(() => {
          if (!touched.current) setAt((n) => (n + 1) % ALL.length);
        }, 3200);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const cur = ALL[at];
  return (
    <section id="skills" className="hs" ref={root}>
      <header className="hs-head">
        <h2 className="cal">What I bring</h2>
        <p>The design and technical skills behind every look. Pick one to see it in my work.</p>
      </header>
      <div className="hs-ring">
        <List items={LEFT} side="l" at={at} pick={pick} />
        <figure className="hs-look" aria-live="polite">
          <div className="hs-stage">
            {ALL.map((s, n) => (
              <img key={s.t} src={s.img} alt={n === at ? s.alt : ""} aria-hidden={n !== at} data-on={n === at ? "" : undefined} data-fill={s.fill ? "" : undefined} loading="lazy" />
            ))}
          </div>
          <figcaption>
            <span>{cur.t}</span>
            <a href={cur.href}>From {cur.from}</a>
          </figcaption>
        </figure>
        <List items={RIGHT} side="r" at={at} pick={pick} />
      </div>
    </section>
  );
}

/** "Have a project in mind?": the turn from the work to getting in touch. */
export function HomeCta() {
  return (
    <section className="hc" aria-labelledby="hc-title">
      <h2 id="hc-title" className="cal">
        Have a project in mind? Let&rsquo;s make something together.
      </h2>
      <div className="hc-row">
        <button type="button" className="hc-btn dark" onClick={goHomeContact}>
          Get in touch
        </button>
        <a className="hc-btn" href="/about">
          About me
        </a>
      </div>
    </section>
  );
}
