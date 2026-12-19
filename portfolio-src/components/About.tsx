"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassPill } from "./GlassItem";
import { NextProject } from "./Wayfinding";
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

/** The tools bar: icons from the Figma file, names as real text. */
const TOOLS = [
  { id: "photoshop", name: "Photoshop", w: 48, h: 47 },
  { id: "illustrator", name: "Illustrator", w: 54, h: 54 },
  { id: "indesign", name: "InDesign", w: 50, h: 50 },
  { id: "figma", name: "Figma", w: 47, h: 47 },
  { id: "procreate", name: "Procreate", w: 53, h: 53 },
  { id: "blender", name: "Blender", w: 51, h: 44 },
];

/** Pairs of cards, in the order of the Figma frames: about me page, scroll 1, scroll 2. */
const PAIRS = 3;
/** Phones open on the photo alone, so her face is clear; the cards come in from the first scroll. */
const pagesNow = () => (window.matchMedia("(max-aspect-ratio: 11/10)").matches ? PAIRS + 1 : PAIRS);
const pairAt = (page: number) => page - (pagesNow() - PAIRS);


/** Where the two spots are, as fractions of the screen. */
const SPOTS = {
  land: { ax: 0.215, ay: 0.36, bx: 0.785, by: 0.6 },
  port: { ax: 0.47, ay: 0.255, bx: 0.53, by: 0.645 },
};

const PORTRAIT = "(max-aspect-ratio: 11/10)";


export default function About() {
  const root = useRef<HTMLElement>(null);
  const pill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const cards = gsap.utils.toArray<HTMLElement>(".orbit-card", el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Cards are placed with whole-pixel left/top and carry no transform while
    // they rest, so their text renders as sharp as the rest of the page.
    const layout = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const portrait = window.matchMedia(PORTRAIT).matches;
      const s = portrait ? SPOTS.port : SPOTS.land;
      el.style.setProperty("--fit", "1");
      const nav = document.querySelector(".nav")?.getBoundingClientRect();
      // on phones the name steps aside while cards show, so they may use its space
      const low = el.querySelector(".about-tools")?.getBoundingClientRect();
      const top = (nav?.bottom ?? 0) + (portrait ? 18 : 12);
      const bottom = (low?.top ?? H) - (portrait ? 22 : 12);
      const tall = (side: number) => Math.max(...cards.filter((_, i) => i % 2 === side).map((c) => c.offsetHeight));
      const hA = tall(0);
      const hB = tall(1);
      // only if the cards could not fit, set their type a little smaller (never scaled)
      const raw = portrait ? (bottom - top - 18) / (hA + hB) : (bottom - top) / Math.max(hA, hB);
      const fit = Number.isFinite(raw) && raw > 0 ? Math.min(1, Math.max(0.6, raw)) : 1;
      el.style.setProperty("--fit", fit.toFixed(3));
      const ay = portrait ? top + (hA * fit) / 2 : Math.max(s.ay * H, top + (hA * fit) / 2);
      const by = portrait ? bottom - (hB * fit) / 2 : Math.min(s.by * H, bottom - (hB * fit) / 2);
      cards.forEach((c, i) => {
        const left = i % 2 === 0;
        const x = (left ? s.ax : s.bx) * W;
        const y = left ? ay : by;
        c.style.left = Math.round(x - c.offsetWidth / 2) + "px";
        c.style.top = Math.round(y - c.offsetHeight / 2) + "px";
      });
    };

    // Which pair is showing, and the reveal from one pair to the next: the cards
    // in view wipe away upwards while the next pair rises in from below, their
    // lines following one after another. Scrolling back plays it the other way.
    let shown = -1;
    let tl: gsap.core.Timeline | null = null;
    const pairOf = (p: number) => cards.filter((_, i) => Math.floor(i / 2) === p);
    const lines = (cs: HTMLElement[]) => cs.flatMap((c) => Array.from(c.children) as HTMLElement[]);

    const show = (p: number) => {
      if (p === shown) return;
      const from = shown;
      const dir = p > from ? 1 : -1;
      shown = p;
      tl?.progress(1).kill();
      const out = from >= 0 ? pairOf(pairAt(from)) : [];
      const inc = pairOf(pairAt(p));
      el.toggleAttribute("data-cards", pairAt(p) >= 0);
      cards.forEach((c, i) => c.toggleAttribute("inert", Math.floor(i / 2) !== pairAt(p)));
      if (reduce) {
        gsap.set(cards, { autoAlpha: 0 });
        gsap.set(inc, { autoAlpha: 1 });
        return;
      }
      const hidden = dir > 0 ? "inset(0% 0% 100% 0% round 2em)" : "inset(100% 0% 0% 0% round 2em)";
      const enter = dir > 0 ? "inset(100% 0% 0% 0% round 2em)" : "inset(0% 0% 100% 0% round 2em)";
      tl = gsap.timeline({
        onComplete: () => {
          gsap.set(cards, { clearProps: "transform,clipPath" });
          gsap.set(lines(cards), { clearProps: "transform,opacity" });
        },
      });
      if (out.length)
        tl.to(out, {
          y: -dir * 36,
          clipPath: hidden,
          autoAlpha: 0,
          duration: 0.55,
          ease: "power2.in",
          stagger: 0.06,
        });
      if (inc.length) tl.fromTo(
        inc,
        { autoAlpha: 0, y: dir * 48, clipPath: enter },
        {
          autoAlpha: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0% round 2em)",
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.09,
        },
        out.length ? 0.32 : 0,
      ).fromTo(
        lines(inc),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.045 },
        out.length ? 0.48 : 0.16,
      );
    };

    gsap.set(cards, { autoAlpha: 0 });
    layout();

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: () => "+=" + window.innerHeight * 1.1 * (pagesNow() - 1),
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const pages = pagesNow();
        const f = self.progress * (pages - 1);
        const p = Math.min(pages - 1, Math.round(f));
        el.dataset.page = String(p);
        pill.current?.toggleAttribute("data-done", f > pages - 1.3);
        if (shown >= 0) show(p);
      },
      onRefresh: (self) => {
        el.dataset.pinStart = String(Math.round(self.start));
        el.dataset.pinEnd = String(Math.round(self.end));
      },
    });

    // On arrival: the photo fades up, then the first pair is revealed.
    const intro = gsap.timeline({ delay: 0.1 });
    if (!reduce) {
      intro
        .from(".about-photo img", { opacity: 0, duration: 1.1, ease: "power2.out" }, 0)
        .from(".about-fade", { opacity: 0, y: 20, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0.2)
        .call(() => show(Number(el.dataset.page || 0)), [], 0.35);
    } else show(0);

    let lastW = window.innerWidth;
    let lastH = window.innerHeight;
    const onResize = () => {
      // ignore the small height changes of a phone's address bar
      if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 120) return;
      lastW = window.innerWidth;
      lastH = window.innerHeight;
      layout();
    };
    window.addEventListener("resize", onResize);

    document.documentElement.removeAttribute("data-intro");
    document.documentElement.setAttribute("data-ready", "");

    const refresh = () => {
      layout();
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", refresh);
      intro.kill();
      tl?.kill();
      st.kill();
    };
  }, []);

  const next = () => {
    const el = root.current;
    if (!el) return;
    const start = Number(el.dataset.pinStart || 0);
    const end = Number(el.dataset.pinEnd || 0);
    const page = Number(el.dataset.page || 0);
    const pages = pagesNow();
    if (page >= pages - 1) return;
    scrollToTarget(start + ((end - start) * (page + 1)) / (pages - 1), 1.8);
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

        <ul className="about-tools about-fade" aria-label="Tools">
          {TOOLS.map((t) => (
            <li key={t.id}>
              <img src={`/figma/tool-${t.id}.svg`} alt="" width={t.w} height={t.h} />
              <span>{t.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="about-end">
        <NextProject current="about" />
      </div>

      <footer className="about-foot">
        <p>© 2026 Vaishnavi Bhosale. All rights reserved.</p>
      </footer>
    </>
  );
}
