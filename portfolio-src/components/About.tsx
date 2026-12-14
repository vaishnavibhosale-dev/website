"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassPill } from "./GlassItem";
import EyeButton from "./EyeButton";
import { scrollToTarget } from "./SmoothScroll";
import { goHome } from "./Nav";

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  "TECHNICAL SKETCHING",
  "DIGITAL ILLUSTRATIONS",
  "DRAPING",
  "PATTERN MAKING",
  "STYLING",
  "SURFACE EMBELLISHMENT",
  "GARMENT CONSTRUCTION",
  "GRAPHIC DESIGN",
];

const JOBS = [
  { place: "Blanco Bespoke", role: "Fashion Intern", when: "June 2026 - August 2026", span: "3 Months" },
  { place: "Simplux", role: "Graphic Designer", when: "July 2025 - November 2025", span: "5 Months" },
  { place: "Equip9", role: "Head Designer, 3D Designer", when: "March 2025 - May 2025", span: "3 Months" },
  { place: "Dynamic", role: "Freelance Product Designer", when: "December 2024 - January 2025", span: "1 Month" },
];

/** Pairs of cards, in the order of the Figma frames: about me page, scroll 1, scroll 2. */
const PAGES = 3;

/**
 * The cards ride on a cylinder that stands around the photo. A card in view sits
 * at 60 deg either side of the front. When the page turns, the pair in view keeps
 * going round the sides (turning edge-on, shrinking and dimming) until it is
 * behind the photo at 180 deg, and the next pair comes round from behind into the
 * same two spots. Nothing leaves the screen: everything stays on the cylinder.
 */
const SLOT = 60;

/** Where the two spots are, as fractions of the screen. */
const SPOTS = {
  land: { ax: 0.215, ay: 0.36, bx: 0.785, by: 0.6 },
  port: { ax: 0.47, ay: 0.255, bx: 0.53, by: 0.645 },
};

const PORTRAIT = "(max-aspect-ratio: 11/10)";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, t: number) => {
  const x = clamp01((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

export default function About() {
  const root = useRef<HTMLElement>(null);
  const pill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const cards = gsap.utils.toArray<HTMLElement>(".orbit-card", el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.set(cards, { xPercent: -50, yPercent: -50, transformPerspective: 1400, force3D: true });

    // Screen size, ignoring the small height changes of a phone's address bar.
    let W = 0;
    let H = 0;
    const measure = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w !== W || Math.abs(h - H) > 120) {
        W = w;
        H = h;
      }
    };
    measure();

    let turnF = 0; // 0..PAGES-1, where the scroll is
    let entry = reduce ? 0 : 1; // 1 = first pair still behind the photo (load)

    // The free band between the nav and the name/tools at the bottom, and how
    // tall the cards on each side are, so the cards always fit (short phones too).
    let fitBox = { top: 0, bottom: 0, hA: 0, hB: 0 };
    const fitMeasure = () => {
      const nav = document.querySelector(".nav")?.getBoundingClientRect();
      const portrait = window.matchMedia(PORTRAIT).matches;
      const low = el.querySelector(portrait ? ".about-name" : ".about-tools")?.getBoundingClientRect();
      const tall = (side: number) => Math.max(...cards.filter((_, i) => i % 2 === side).map((c) => c.offsetHeight));
      fitBox = {
        top: (nav?.bottom ?? 0) + 12,
        bottom: (low?.top ?? H) - 12,
        hA: tall(0),
        hB: tall(1),
      };
    };

    const render = () => {
      const portrait = window.matchMedia(PORTRAIT).matches;
      const s = portrait ? SPOTS.port : SPOTS.land;
      const { top, bottom, hA, hB } = fitBox;
      const room = bottom - top;
      // shrink the cards only when they could not fit otherwise
      const raw = portrait ? (room - 12) / (hA + hB) : room / Math.max(hA, hB);
      const fit = Number.isFinite(raw) && raw > 0 ? Math.min(1, Math.max(0.55, raw)) : 1;
      const ax = s.ax * W;
      const bx = s.bx * W;
      const ay = portrait ? top + (hA * fit) / 2 : Math.max(s.ay * H, top + (hA * fit) / 2);
      const by = portrait ? bottom - (hB * fit) / 2 : Math.min(s.by * H, bottom - (hB * fit) / 2);
      const sin = Math.sin((SLOT * Math.PI) / 180);
      const cx = (ax + bx) / 2;
      const cy = (ay + by) / 2;
      const vx = (bx - ax) / (2 * sin);
      const vy = (by - ay) / (2 * sin);

      const page = Math.min(PAGES - 2, Math.floor(turnF));
      const t = smooth(0.08, 0.92, turnF - page); // a rest on each pair, then the turn

      cards.forEach((c, i) => {
        const pair = Math.floor(i / 2);
        const side = i % 2 === 0 ? -1 : 1; // left spot or right spot
        // a: 0 = in its spot, 1 = behind the photo
        let a = 1;
        if (pair === page) a = smooth(0, 0.66, t);
        else if (pair === page + 1) a = 1 - smooth(0.34, 1, t);
        if (pair === 0) a = Math.max(a, entry);

        const deg = side * (SLOT + (180 - SLOT) * a);
        const r = (deg * Math.PI) / 180;
        const depth = Math.cos(r); // 0.5 in its spot, -1 straight behind
        const k = clamp01((depth + 1) / 1.5); // 1 in its spot, 0 behind
        const behind = depth < 0;

        gsap.set(c, {
          x: cx + vx * Math.sin(r),
          y: cy + vy * Math.sin(r),
          scale: fit * (0.6 + 0.4 * k),
          rotationY: reduce ? 0 : (deg - side * SLOT) * 0.55,
          opacity: reduce ? (a < 0.5 ? 1 : 0) : smooth(-0.99, -0.55, depth),
          zIndex: behind ? 5 : 30,
          visibility: depth < -0.985 ? "hidden" : "visible",
          "--dim": ((1 - k) * 0.7).toFixed(3),
        });
        c.toggleAttribute("inert", a > 0.25);
      });
    };

    fitMeasure(); // before the trigger below first draws the cards
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: () => "+=" + window.innerHeight * 1.15 * (PAGES - 1),
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        turnF = self.progress * (PAGES - 1);
        el.dataset.page = String(Math.round(turnF));
        el.style.setProperty("--end", String(smooth(0.8, 1, self.progress)));
        pill.current?.toggleAttribute("data-done", turnF > PAGES - 1.3);
        render();
      },
      onRefresh: (self) => {
        el.dataset.pinStart = String(Math.round(self.start));
        el.dataset.pinEnd = String(Math.round(self.end));
      },
    });
    fitMeasure();
    render();

    // On arrival the first pair comes round from behind the photo.
    const intro = gsap.timeline({ delay: 0.15 });
    if (!reduce) {
      const p = { e: 1 };
      intro
        .from(".about-photo", { opacity: 0, scale: 1.05, duration: 1.3, ease: "power2.out" }, 0)
        .to(p, { e: 0, duration: 1.5, ease: "power3.out", onUpdate: () => ((entry = p.e), render()) }, 0.2)
        .from(".about-fade", { opacity: 0, y: 20, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0.3);
    }

    const onResize = () => {
      measure();
      fitMeasure();
      render();
    };
    window.addEventListener("resize", onResize);

    document.documentElement.removeAttribute("data-intro");
    document.documentElement.setAttribute("data-ready", "");

    const refresh = () => {
      fitMeasure();
      ScrollTrigger.refresh();
      render();
    };
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", refresh);
      intro.kill();
      st.kill();
    };
  }, []);

  const next = () => {
    const el = root.current;
    if (!el) return;
    const start = Number(el.dataset.pinStart || 0);
    const end = Number(el.dataset.pinEnd || 0);
    const page = Number(el.dataset.page || 0);
    if (page >= PAGES - 1) return;
    scrollToTarget(start + ((end - start) * (page + 1)) / (PAGES - 1), 1.8);
  };

  return (
    <>
      <div className="scroll-pill about-pill" ref={pill}>
        <GlassPill onClick={next}>Scroll for more ;)</GlassPill>
      </div>

      <section id="about" ref={root} className="about">
        <div className="about-photo">
          <img src="/figma/about-woman.webp" alt="Vaishnavi, seen on a camera's screen" />
        </div>

        {/* 1. intro */}
        <article className="orbit-card about-card intro">
          <h2>VAISHNAVI BHOSALE</h2>
          <p>
            I&apos;m a fashion designer with a curious mind and an eye for the unexpected. Drawn to experimentation,
            thoughtful details and unconventional ideas, I love creating designs that tell stories, challenge
            perspectives and serve a purpose.
          </p>
          <EyeButton className="in-card" onClick={() => goHome("contact")}>
            Let&rsquo;s Connect ;)
          </EyeButton>
        </article>

        {/* 2. skills */}
        <article className="orbit-card about-card skills">
          <h2>SKILLS</h2>
          <ul>
            {SKILLS.map((s, i) => (
              <li key={s} className={i === 0 ? "hot" : ""}>
                <svg viewBox="0 0 11 11" aria-hidden>
                  <path
                    d="M5.5 .6l1.42 3.09 3.39.42-2.5 2.32.68 3.34L5.5 8.09 2.51 9.77l.68-3.34-2.5-2.32 3.39-.42z"
                    fill="currentColor"
                  />
                </svg>
                {s}
              </li>
            ))}
          </ul>
        </article>

        {/* 3-6. work experience, newest first */}
        {JOBS.map((j) => (
          <article key={j.place} className="orbit-card about-card job">
            <h2>WORK EXPERIENCE</h2>
            <p className="job-place">{j.place}</p>
            <p>
              {j.role}
              <br />
              {j.when}
              <br />
              {j.span}
            </p>
          </article>
        ))}

        <div className="about-name about-fade">
          <p className="n1">VAISHNAVI BHOSALE</p>
          <p className="n2">FASHION DESIGNER</p>
        </div>

        <img
          className="about-tools about-fade"
          src="/figma/about-tools.webp"
          alt="Tools: Photoshop, Illustrator, InDesign, Figma, Procreate, Blender"
        />

        <p className="about-copy">© 2026 Vaishnavi Bhosale. All rights reserved.</p>
      </section>
    </>
  );
}
