"use client";
/* eslint-disable @next/next/no-img-element */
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

/** Her skills, from the About page, either side of a look from the line-up. */
const LEFT = [
  { i: "pen", t: "Fashion illustration", d: "Collections drawn out by hand" },
  { i: "bulb", t: "Concept development", d: "A clear idea behind every look" },
  { i: "search", t: "Research and trends", d: "Trend analysis and styling" },
  { i: "swatch", t: "Material exploration", d: "Fabrics and surface embellishment" },
];
const RIGHT = [
  { i: "drape", t: "Draping", d: "Shaping fabric on the form" },
  { i: "cut", t: "Pattern making", d: "From block to final pattern" },
  { i: "needle", t: "Garment construction", d: "Toiles through to the finished piece" },
  { i: "doc", t: "Technical flats and tech packs", d: "Ready for sampling" },
];

function List({ items, side }: { items: typeof LEFT; side: "l" | "r" }) {
  return (
    <ul className={`hs-list ${side}`}>
      {items.map((s) => (
        <li key={s.t}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d={ICON[s.i]} />
          </svg>
          <b>{s.t}</b>
          <span>{s.d}</span>
        </li>
      ))}
    </ul>
  );
}

export function HomeSkills() {
  return (
    <section id="skills" className="hs">
      <header className="hs-head">
        <h2 className="cal">What I bring</h2>
        <p>The design and technical skills behind every look.</p>
      </header>
      <div className="hs-ring">
        <List items={LEFT} side="l" />
        <figure className="hs-look">
          <img src="/showtime-media/look-1.webp?v=3" alt="Look 1 from Showtime Secrets, drawn by hand" loading="lazy" />
        </figure>
        <List items={RIGHT} side="r" />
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
