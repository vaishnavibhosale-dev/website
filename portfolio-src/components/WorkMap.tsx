/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * The work as a map: five stops on a running stitch drawn across pattern paper.
 * Scrolling sews the route; each project arrives as the stitch reaches its pin.
 * The filter dims the stops that don't match, the route stays.
 */
const STOPS = [
  { id: "cosplay", href: "/cosplay", title: "Lady Macbeth", kind: "Cosplay", place: "11th-century Scotland", line: "A noblewoman's ambition, from regal dominance to psychological decay.", img: "/figma/card-cosplay.webp", pos: "50% 25%" },
  { id: "casa", href: "/casa", title: "Casa Reimagined", kind: "High fashion collection", place: "Barcelona", line: "A high fashion collection on the details of Casa Batlló that people walk past.", img: "/figma/card-casa.webp", pos: "50% 30%" },
  { id: "wow", href: "/wow", title: "Puppet of Tech", kind: "Wearable art", place: "World of WearableArt", line: "A bamboo cage and a halter of white cables, hung on strings.", img: "/wow-media/photo-front.webp?v=2", pos: "50% 40%" },
  { id: "showtime", href: "/showtime", title: "Showtime Secrets", kind: "Lingerie", place: "With Hunkemöller", line: "Bold spectacle on stage, intimate layers beneath.", img: "/showtime-media/mood-board.webp", pos: "50% 50%" },
  { id: "blanco", href: "/blanco", title: "Blanco internship", kind: "Internship", place: "A bespoke menswear house", line: "From the cutting table to the shop floor.", img: "/figma/card-blanco.webp", pos: "50% 50%" },
] as const;

const KINDS = ["All", ...STOPS.map((s) => s.kind)];

/** A smooth curve through points (Catmull-Rom, as cubic Béziers). */
function curve(p: { x: number; y: number }[]) {
  if (p.length < 2) return "";
  let d = `M${p[0].x},${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i];
    const b = p[i];
    const c = p[i + 1];
    const e = p[i + 2] ?? c;
    d += ` C${b.x + (c.x - a.x) / 6},${b.y + (c.y - a.y) / 6} ${c.x - (e.x - b.x) / 6},${c.y - (e.y - b.y) / 6} ${c.x},${c.y}`;
  }
  return d;
}

export default function WorkMap() {
  const root = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [kind, setKind] = useState("All");

  useEffect(() => {
    const el = board.current;
    const sec = root.current;
    if (!el || !sec) return;
    const svg = el.querySelector("svg")!;
    const route = svg.querySelector<SVGPathElement>(".wm-route")!;
    const reveal = svg.querySelector<SVGPathElement>(".wm-reveal")!;
    const needle = svg.querySelector<SVGGElement>(".wm-needle")!;
    const stops = [...el.querySelectorAll<HTMLElement>("[data-stop]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let len = 1;
    let marks: number[] = [];
    let progress = reduce ? 1 : 0;

    const paint = () => {
      reveal.style.strokeDashoffset = String(len * (1 - progress));
      const pt = route.getPointAtLength(len * progress);
      const ahead = route.getPointAtLength(Math.min(len, len * progress + 2));
      const ang = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
      needle.setAttribute("transform", `translate(${pt.x},${pt.y}) rotate(${ang})`);
      needle.style.opacity = progress > 0.002 && progress < 0.995 ? "1" : "0";
      stops.forEach((s, i) => s.toggleAttribute("data-on", progress >= marks[i] - 0.015));
    };

    const build = () => {
      const box = el.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      const pts = stops.map((s) => {
        const pin = s.querySelector<HTMLElement>(".wm-pin")!.getBoundingClientRect();
        return { x: pin.left + pin.width / 2 - box.left, y: pin.top + pin.height / 2 - box.top };
      });
      const start = { x: pts[0].x - 60, y: 28 };
      const end = { x: box.width / 2, y: box.height - 28 };
      const all = [start, ...pts, end];
      const d = curve(all);
      const [sl, el2] = [el.querySelector<HTMLElement>(".wm-end.a"), el.querySelector<HTMLElement>(".wm-end.b")];
      if (sl) Object.assign(sl.style, { left: `${Math.max(70, start.x)}px`, top: `${start.y}px` });
      if (el2) Object.assign(el2.style, { left: `${end.x}px`, top: `${end.y}px` });
      route.setAttribute("d", d);
      reveal.setAttribute("d", d);
      len = route.getTotalLength();
      reveal.style.strokeDasharray = `${len} ${len}`;
      // how far along the route each pin sits
      marks = pts.map((p) => {
        let best = 0;
        let bd = Infinity;
        for (let l = 0; l <= len; l += 6) {
          const q = route.getPointAtLength(l);
          const dd = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
          if (dd < bd) {
            bd = dd;
            best = l;
          }
        }
        return best / len;
      });
      paint();
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    let st: ScrollTrigger | undefined;
    if (!reduce) {
      st = ScrollTrigger.create({
        trigger: el,
        start: "top 75%",
        end: "bottom 70%",
        scrub: 0.6,
        onUpdate: (self) => {
          progress = self.progress;
          paint();
        },
      });
    }
    return () => {
      ro.disconnect();
      st?.kill();
    };
  }, []);

  return (
    <section id="work" ref={root} className="wm">
      <header className="wm-head">
        <h2 className="cal">Projects, mapped ;)</h2>
        <p>Five stops, one thread. Follow it, or jump to a project.</p>
        <div className="glass wm-filter" role="group" aria-label="Show projects by kind">
          {KINDS.map((k) => (
            <button
              key={k}
              type="button"
              className="glass-item"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
            >
              {k}
            </button>
          ))}
        </div>
      </header>

      <div className="wm-board" ref={board}>
        <svg className="wm-svg" aria-hidden>
          <defs>
            <mask id="wm-mask" maskUnits="userSpaceOnUse">
              <path className="wm-reveal" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
            </mask>
          </defs>
          <path className="wm-route" fill="none" mask="url(#wm-mask)" />
          <g className="wm-needle">
            <path d="M-34,0 L10,0" />
            <ellipse cx="-28" cy="0" rx="4.5" ry="1.8" />
          </g>
        </svg>
        <span className="wm-end a">Start here</span>
        <a className="wm-end b" href="#skills">
          Next stop: what I bring
        </a>
        <ol className="wm-stops">
          {STOPS.map((s, i) => (
            <li
              key={s.id}
              data-stop
              className={`wm-stop s${i + 1}`}
              data-dim={kind !== "All" && kind !== s.kind ? "" : undefined}
            >
              <span className="wm-pin" aria-hidden />
              <a href={s.href} className="wm-card">
                <span className="wm-img">
                  <img src={s.img} alt="" loading="lazy" style={{ objectPosition: s.pos }} />
                </span>
                <span className="wm-meta">
                  <span className="wm-kind">{s.kind}</span>
                  {s.place}
                </span>
                <span className="wm-title cal">{s.title}</span>
                <span className="wm-line">{s.line}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
