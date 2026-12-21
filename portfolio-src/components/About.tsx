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

/** Skills, grouped the way studios read a CV: design first, then the technical side.
    The digital side is the tools bar at the foot of the page. */
const SKILLS = [
  {
    group: "Design",
    items: [
      "Fashion illustration",
      "Concept development",
      "Research and trend analysis",
      "Material exploration",
      "Surface embellishment",
      "Styling",
    ],
  },
  {
    group: "Technical",
    items: ["Draping", "Pattern making", "Garment construction", "Technical flats", "Tech packs"],
  },
];

const JOBS = [
  { place: "Blanco Bespoke", role: "Fashion Intern", when: "Jun 2026 – Aug 2026", span: "3 months" },
  { place: "Simplux", role: "Graphic Designer", when: "Jul 2025 – Nov 2025", span: "5 months" },
  { place: "Equip9", role: "Head Designer, 3D Designer", when: "Mar 2025 – May 2025", span: "3 months" },
  { place: "Dynamic", role: "Freelance Product Designer", when: "Dec 2024 – Jan 2025", span: "1 month" },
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

/** Pairs of cards: who she is and how she works, then what she can do and where she has done it. */
const PAIRS = 2;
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
      const tools = el.querySelector<HTMLElement>(".about-tools");
      const low = tools?.getBoundingClientRect();
      // the tools bar may still be rising in (y: 20 -> 0), so measure where it will rest
      const lift = tools ? Number(gsap.getProperty(tools, "y")) || 0 : 0;
      const top = (nav?.bottom ?? 0) + (portrait ? 18 : 12);
      const bottom = (low ? low.top - lift : H) - (portrait ? 22 : 12);
      const side = (i: number) => cards.filter((_, k) => k % 2 === i);
      const hA = Math.max(...side(0).map((c) => c.offsetHeight));
      const hB = Math.max(...side(1).map((c) => c.offsetHeight));
      const wA = Math.max(...side(0).map((c) => c.offsetWidth));
      const wB = Math.max(...side(1).map((c) => c.offsetWidth));
      const ok = (n: number) => Number.isFinite(n) && n > 0;
      const GAP = 16;
      // Only if the cards could not fit is their type set a little smaller (never scaled).
      // Tall screens stack the pair; a tall window that is too short for that (a
      // narrow desktop window, a tablet) sets them side by side instead, so they never overlap.
      let row = !portrait;
      let raw = portrait ? (bottom - top - 18) / (hA + hB) : (bottom - top) / Math.max(hA, hB);
      if (portrait && raw < 0.9) {
        const across = Math.min((bottom - top) / Math.max(hA, hB), (W - 3 * GAP) / (wA + wB));
        if (ok(across) && across > raw) {
          row = true;
          raw = across;
        }
      }
      const fit = ok(raw) ? Math.min(1, Math.max(0.5, raw)) : 1;
      el.style.setProperty("--fit", fit.toFixed(3));
      const mid = (top + bottom) / 2;
      cards.forEach((c, i) => {
        const left = i % 2 === 0;
        const w = c.offsetWidth;
        const h = c.offsetHeight;
        let x: number;
        let y: number;
        if (portrait && row) {
          x = left ? GAP + (wA * fit) / 2 : W - GAP - (wB * fit) / 2;
          y = mid;
        } else if (portrait) {
          x = (left ? s.ax : s.bx) * W;
          y = left ? top + (hA * fit) / 2 : bottom - (hB * fit) / 2;
        } else {
          x = (left ? s.ax : s.bx) * W;
          y = left ? Math.max(s.ay * H, top + (hA * fit) / 2) : Math.min(s.by * H, bottom - (hB * fit) / 2);
        }
        c.style.left = Math.round(x - w / 2) + "px";
        c.style.top = Math.round(y - h / 2) + "px";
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
          duration: 0.45,
          ease: "power3.out",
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
        out.length ? 0.24 : 0,
      ).fromTo(
        lines(inc),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.045 },
        out.length ? 0.4 : 0.16,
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
        .fromTo(".about-photo img", { opacity: 0 }, { opacity: 1, duration: 1.1, ease: "power2.out" }, 0)
        .fromTo(
          ".about-fade",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 },
          0.2,
        )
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

        {/* 1. who she is */}
        <article className="orbit-card about-card intro">
          <h2>VAISHNAVI BHOSALE</h2>
          <p>
            I&apos;m Vaishnavi Bhosale, a fashion designer interested in the relationship between form, function,
            material and storytelling.
          </p>
          <p>
            My work explores experimental womenswear, sculptural silhouettes and unconventional construction
            techniques. I enjoy translating unexpected references into garments, combining conceptual research with
            hands-on experimentation and technical development.
          </p>
        </article>

        {/* 2. how she works */}
        <article className="orbit-card about-card intro approach">
          <h2>APPROACH</h2>
          <p>
            From developing collections through illustration and draping to pattern making, garment construction and
            technical documentation, I approach design as a process that moves from an initial idea to a tangible
            outcome.
          </p>
          <p>
            I&apos;m particularly interested in contemporary luxury fashion, craftsmanship and the possibilities of
            making clothing more expressive and adaptable.
          </p>
        </article>

        {/* 3. skills, by kind */}
        <article className="orbit-card about-card skills">
          <h2>SKILLS</h2>
          {SKILLS.map((g, gi) => (
            <div key={g.group} className="skill-group">
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((s, i) => (
                  <li key={s} className={gi === 0 && i === 0 ? "hot" : ""}>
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
            </div>
          ))}
        </article>

        {/* 4. work experience, newest first, then what's next */}
        <article className="orbit-card about-card jobs">
          <h2>WORK EXPERIENCE</h2>
          <ol>
            {JOBS.map((j) => (
              <li key={j.place}>
                <p className="job-place">
                  {j.place} <span>{j.role}</span>
                </p>
                <p className="job-when">
                  {j.when} <span aria-hidden>·</span> {j.span}
                </p>
              </li>
            ))}
          </ol>
          <p className="availability">
            <span className="dot" aria-hidden />
            Available for junior fashion designer opportunities and collaborative projects from January 2027.
          </p>
          <EyeButton className="in-card" onClick={() => goHome("contact")}>
            Let&rsquo;s Connect ;)
          </EyeButton>
        </article>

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
