"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { goHomeContact } from "./homeLinks";

gsap.registerPlugin(ScrollTrigger);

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
type Skill = { i: string; t: string; d: string; img: string; alt: string; from: string; href: string; fill?: boolean; pos?: string };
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
  { i: "doc", t: "Technical flats and tech packs", d: "Ready for sampling", img: "/lady-macbeth/tech-2.webp", alt: "Tech pack for the Lady Macbeth corset top, centre front", from: "Lady Macbeth", href: "/cosplay", fill: true, pos: "50% 62%" },
];
const ALL = [...LEFT, ...RIGHT];

export function HomeSkills() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLElement>(null);

  // On wide screens the section pins and scrolling down moves the cards sideways.
  // On phones and with reduced motion the row is a normal swipeable strip.
  useEffect(() => {
    const sec = root.current, row = track.current;
    if (!sec || !row) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      sec.dataset.pinned = "";
      const dist = () => Math.max(0, row.scrollWidth - sec.clientWidth);
      const tw = gsap.to(row, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (st) => bar.current?.style.setProperty("--p", String(st.progress)),
        },
      });
      return () => {
        tw.scrollTrigger?.kill();
        tw.kill();
        delete sec.dataset.pinned;
      };
    });
    const onScroll = () => {
      if (sec.dataset.pinned === undefined) {
        const max = row.scrollWidth - row.clientWidth;
        bar.current?.style.setProperty("--p", String(max > 0 ? row.scrollLeft / max : 0));
      }
    };
    row.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      mm.revert();
      row.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="skills" className="hs" ref={root}>
      <header className="hs-head">
        <h2 className="cal">What I bring</h2>
        <p>The design and technical skills behind every look, each shown in my own work.</p>
      </header>
      <ol className="hs-track" ref={track}>
        {ALL.map((s) => (
          <li key={s.t} className="hs-card">
            <a href={s.href} aria-label={`${s.t}, from ${s.from}`}>
              <figure className="hs-pic">
                <img src={s.img} alt={s.alt} data-fill={s.fill ? "" : undefined} style={s.pos ? { objectPosition: s.pos } : undefined} loading="lazy" />
              </figure>
              <div className="hs-body">
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d={ICON[s.i]} />
                </svg>
                <b>{s.t}</b>
                <span>{s.d}</span>
                <em>From {s.from}</em>
              </div>
            </a>
          </li>
        ))}
      </ol>
      <div className="hs-progress" aria-hidden>
        <i ref={bar} />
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
