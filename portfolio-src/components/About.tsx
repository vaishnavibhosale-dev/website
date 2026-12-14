"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { place } from "@/lib/place";
import { GlassPill } from "./GlassItem";
import { scrollToTarget } from "./SmoothScroll";
import { goHome } from "./Nav";

gsap.registerPlugin(ScrollTrigger);

const PORTRAIT = "(max-aspect-ratio: 11/10)";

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
  {
    place: "Blanco Bespoke",
    role: "Fashion Intern",
    when: "June 2026 - August 2026",
    span: "3 Months",
  },
  {
    place: "Simplux",
    role: "Graphic Designer",
    when: "July 2025 - November 2025",
    span: "5 Months",
  },
  {
    place: "Equip9",
    role: "Head Designer, 3D Designer",
    when: "March 2025 - May 2025",
    span: "3 Months",
  },
  {
    place: "Dynamic",
    role: "Freelance Product Designer",
    when: "December 2024 - January 2025",
    span: "1 Month",
  },
];

/**
 * The cards sit on one turning cylinder. Card i is at angle (i - turn) * STEP - STEP/2,
 * so the two cards in view are at -30 deg (upper left) and +30 deg (lower right).
 * Each scroll page turns it by two cards (120 deg): the right card swings across the
 * front into the left spot, the left card rolls away, and the next pair comes round.
 * Order follows the Figma frames: about me page, scroll 1, scroll 2.
 */
const STEP = 60;
const PAGES = 3;

/** Where the cylinder sits on each canvas: centre, and the offset at sin = 1. */
const RING = {
  land: { cx: 934.5, cy: 543, vx: 957, vy: 396, k: 1 },
  port: { cx: 225, cy: 427.5, vx: 150, vy: 425, k: 0.92 },
};

const smooth = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};

export default function About() {
  const root = useRef<HTMLElement>(null);
  const pill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const cards = gsap.utils.toArray<HTMLElement>(".orbit-card", el);
    const mm = gsap.matchMedia();

    mm.add(
      { portrait: PORTRAIT, landscape: `not all and ${PORTRAIT}` },
      (ctx) => {
        const ring = ctx.conditions?.portrait ? RING.port : RING.land;
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        gsap.set(cards, {
          xPercent: -50,
          yPercent: -50,
          transformPerspective: 1600,
        });

        // turn: 0 = first pair, 2 = second, 4 = third
        const render = (turn: number) => {
          cards.forEach((c, i) => {
            let a = (i - turn) * STEP - STEP / 2;
            a = ((((a + 180) % 360) + 360) % 360) - 180; // wrap to -180..180
            const r = (a * Math.PI) / 180;
            const depth = Math.cos(r); // 1 = facing you, 0 = side on, <0 = behind
            const front =
              (depth - Math.cos(Math.PI / 6)) / (1 - Math.cos(Math.PI / 6)); // 0 at a slot, 1 dead centre
            const scale =
              ring.k *
              (depth >= 0.866
                ? 1 + 0.08 * front
                : 0.62 + 0.38 * smooth(-0.2, 0.866, depth));
            // flat while in view, turning edge-on as it rolls round the side
            const side = a - Math.max(-30, Math.min(30, a));
            gsap.set(c, {
              x: ring.cx + ring.vx * Math.sin(r),
              y: ring.cy + ring.vy * Math.sin(r),
              scale,
              rotationY: reduce ? 0 : -side * 0.9,
              opacity: smooth(0.12, 0.7, depth),
              zIndex: Math.round(10 + depth * 10),
              visibility: depth < 0.1 ? "hidden" : "visible",
            });
            c.toggleAttribute("inert", depth < 0.8);
          });
        };

        const pinLen = () => window.innerHeight * 1.2 * (PAGES - 1);
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: () => "+=" + pinLen(),
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // a short rest on each pair, then a smooth swing to the next one
            const f = self.progress * (PAGES - 1);
            const page = Math.min(PAGES - 2, Math.floor(f));
            const turn = (page + smooth(0.12, 0.88, f - page)) * 2;
            render(turn);
            el.style.setProperty(
              "--end",
              String(smooth(0.75, 1, self.progress)),
            );
            el.dataset.page = String(Math.round(f));
            pill.current?.toggleAttribute("data-done", f > PAGES - 1.35);
          },
          onRefresh: (self) => {
            el.dataset.pinStart = String(Math.round(self.start));
            el.dataset.pinEnd = String(Math.round(self.end));
          },
        });
        render(0);

        // entry: the cards come round once on arrival, the rest fades up
        if (!reduce) {
          const proxy = { t: -2 };
          gsap.to(proxy, {
            t: 0,
            duration: 1.6,
            ease: "expo.out",
            delay: 0.25,
            onUpdate: () => st.progress < 0.01 && render(proxy.t),
          });
          gsap.from(".about-fade", {
            opacity: 0,
            y: 24,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.08,
            delay: 0.1,
          });
          gsap.from(".about-photo", {
            opacity: 0,
            scale: 1.04,
            duration: 1.4,
            ease: "power2.out",
          });
        }
        return () => st.kill();
      },
    );

    document.documentElement.removeAttribute("data-intro");
    document.documentElement.setAttribute("data-ready", "");

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  const next = () => {
    const el = root.current;
    if (!el) return;
    const start = Number(el.dataset.pinStart || 0);
    const end = Number(el.dataset.pinEnd || 0);
    const page = Number(el.dataset.page || 0);
    if (page >= PAGES - 1) return scrollToTarget(0, 2);
    scrollToTarget(start + ((end - start) * (page + 1)) / (PAGES - 1), 1.6);
  };

  return (
    <>
      <div className="scroll-pill about-pill" ref={pill}>
        <GlassPill onClick={next}>Scroll for more ;)</GlassPill>
      </div>
      <section id="about" ref={root} className="section about">
        <div className="stage">
          <div
            className="about-photo place"
            style={place(
              { x: 445, y: 276, w: 901, h: 562 },
              { x: 45, y: 300, w: 360, h: 225 },
            )}
          >
            <img
              src="/figma/about-woman.webp"
              alt="Vaishnavi, seen on a camera's screen"
            />
          </div>

          <div
            className="orbit place"
            style={place(
              { x: 0, y: 0, w: 1795, h: 1204 },
              { x: 0, y: 0, w: 450, h: 920 },
            )}
          >
            {/* 1. intro */}
            <article className="orbit-card about-card intro">
              <h2>VAISHNAVI BHOSALE</h2>
              <p>
                I&apos;m a fashion designer with a curious mind and an eye for
                the unexpected. Drawn to experimentation, thoughtful details and
                unconventional ideas, I love creating designs that tell stories,
                challenge perspectives and serve a purpose.
              </p>
              <button className="about-cta" onClick={() => goHome("contact")}>
                Let&rsquo;s Connect ;)
              </button>
            </article>

            {/* 2. skills */}
            <article className="orbit-card about-card skills">
              <h2>SKILLS</h2>
              <ul>
                {SKILLS.map((s, i) => (
                  <li key={s} className={i === 0 ? "hot" : ""}>
                    <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden>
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
          </div>

          <div
            className="about-name about-fade place"
            style={place({ x: 169, y: 901 }, { x: 24, y: 790 })}
          >
            <p className="n1">VAISHNAVI BHOSALE</p>
            <p className="n2">FASHION DESIGNER</p>
          </div>

          <img
            className="about-tools about-fade place"
            src="/figma/about-tools.webp"
            alt="Tools: Photoshop, Illustrator, InDesign, Figma, Procreate, Blender"
            style={place(
              { x: 699, y: 995, w: 464, h: 66 },
              { x: 25, y: 838, w: 400, h: 57 },
            )}
          />

          <p
            className="about-copy place"
            style={place({ x: 0, y: 1141, w: 1795 }, { x: 0, y: 906, w: 450 })}
          >
            © 2026 Vaishnavi Bhosale. All rights reserved.
          </p>
        </div>
      </section>
    </>
  );
}
