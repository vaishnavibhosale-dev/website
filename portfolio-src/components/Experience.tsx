/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import IdCard from "./IdCard";
import ProjectCards from "./ProjectCards";
import { PROJECTS } from "./Wayfinding";
import { takeGoto } from "./Nav";
import { place } from "@/lib/place";

gsap.registerPlugin(ScrollTrigger, CustomEase);
ScrollTrigger.config({ ignoreMobileResize: true });

const NAME = "VAISHNAVI";
// The cream screen, centred in the laptop lid (lid: x 336-1460.5, y 227 to the chin at 952).
const SCREEN = { x: 353.5, y: 254.6, w: 1089.5, h: 683.4 };
const PORTRAIT = "(max-aspect-ratio: 11/10)";
// The entrance plays once per page load, not again when the layout switches.
let introPlayed = false;

/**
 * Per layout numbers for the scroll scene, in canvas px.
 * `drop`: how far above its spot the designer card starts (it must begin off screen).
 * `pull`: how far the card is pulled up on scroll.
 * `from`: where the laptop page starts, sitting over the laptop in her hand.
 */
const SCENE = {
  land: {
    drop: -1050,
    pull: -1300,
    from: { x: 113, y: 195, scale: 0.29, rotationX: 38, rotationY: -42, rotationZ: 7 },
  },
  port: {
    drop: -2900,
    pull: -800,
    from: { x: 75, y: 150, scale: 0.36, rotationX: 18, rotationY: -26, rotationZ: 6 },
  },
};

/**
 * Landing page + laptop page, as one pinned scene.
 * On load: name entry + card drop (Figma motion).
 * On scroll: the name lifts away and the card is pulled up on its lanyard, the
 * camera pushes into the laptop in her hand, and that laptop swings round to
 * face you, its screen lights up and the five project cards arrive.
 * Leaving it, the laptop sinks back as the contact page comes up.
 */
export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mm = gsap.matchMedia(root);

    mm.add({ portrait: PORTRAIT, landscape: `not all and ${PORTRAIT}` }, (ctx) => {
      const portrait = Boolean(ctx.conditions?.portrait);
      const cfg = portrait ? SCENE.port : SCENE.land;

      // ---------- Load: name entry + card drop (from the Figma motion data) ----------
      const inOut = CustomEase.create("inOut", "0.36,0,0.64,1");
      const fall = CustomEase.create("fall", "0.54,0.025,0.79,0.79");
      const land = CustomEase.create("land", "0.12,0.58,0.37,1");
      const intro = gsap.timeline({ paused: reduce });

      // Name: per character, centre-out. Quicker than the Figma timing (it read as
      // loading) and without the blur filter, which is costly on 340px text.
      intro.fromTo(
        ".hero-char",
        { y: 48, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          stagger: { each: 0.045, from: "center" },
        },
        0,
      );

      // Card: drops on its lanyard, overshoots and settles with a small swing (2s)
      const D = 1.7;
      const seg = (a: number, b: number) => (b - a) * D;
      const drop = gsap
        .timeline()
        .set(".idcard", { y: cfg.drop, rotation: -0.35 })
        .to(".idcard", { y: cfg.drop, duration: seg(0, 0.12), ease: inOut })
        .to(".idcard", { y: 15, duration: seg(0.12, 0.345), ease: fall })
        .to(".idcard", { y: -8, duration: seg(0.345, 0.43), ease: land })
        .to(".idcard", { y: 3, duration: seg(0.43, 0.52), ease: inOut })
        .to(".idcard", { y: -1, duration: seg(0.52, 0.62), ease: inOut })
        .to(".idcard", { y: 0, duration: seg(0.62, 0.745), ease: inOut });
      const swing = gsap
        .timeline()
        .to(".idcard", { rotation: -0.35, duration: seg(0, 0.12), ease: inOut })
        .to(".idcard", { rotation: -1.96, duration: seg(0.12, 0.345), ease: inOut })
        .to(".idcard", { rotation: 1.24, duration: seg(0.345, 0.505), ease: inOut })
        .to(".idcard", { rotation: -0.64, duration: seg(0.505, 0.66), ease: inOut })
        .to(".idcard", { rotation: 0.23, duration: seg(0.66, 0.8), ease: inOut })
        .to(".idcard", { rotation: 0, duration: seg(0.8, 0.95), ease: inOut });
      intro.add(drop, 0).add(swing, 0);
      // The statement settles in once the name has landed.
      intro.fromTo(
        ".hero-statement-in",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        0.55,
      );
      if (reduce || introPlayed) intro.progress(1);
      introPlayed = true;
      document.documentElement.removeAttribute("data-intro"); // the timeline now owns the start state
      document.documentElement.setAttribute("data-ready", ""); // the head script checks this to recover a stale page

      // ---------- Scroll: landing -> laptop page ----------
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: portrait ? "+=150%" : "+=160%",
          pin: true,
          scrub: 0.7,
          onRefresh: (self) => {
            if (root.current) root.current.dataset.pinEnd = String(Math.round(self.end));
          },
        },
      });

      // 1. Clear the stage. The name only animates on load: here it stays put and
      //    simply fades with the room. The card is pulled up on its lanyard (the
      //    wrapper moves, so it never fights the drop animation on the card itself).
      tl.to(".hero-name", { opacity: 0, duration: 0.12, ease: "power1.in" }, 0.08)
        .to(".hero-work, .hero-statement, .hero-shade", { autoAlpha: 0, y: 16, duration: 0.08, ease: "power1.in" }, 0.02)
        .to(".idcard-wrap", { y: cfg.pull, duration: 0.13, ease: "power2.in" }, 0);

      // 2. Push into the laptop in her hand. The room dims and drifts out of focus.
      tl.to(".hero-woman", { scale: portrait ? 2.1 : 2.5, duration: 0.4, ease: "power2.in" }, 0.06)
        .to(".hero-bg", { scale: 1.18, opacity: 0, duration: 0.34, ease: "power1.in" }, 0.06)
        .to(".hero-woman", { opacity: 0, filter: "blur(6px)", duration: 0.1 }, 0.34);

      // 3. Her laptop becomes the page: it comes out of her hand and swings round to face you.
      tl.fromTo(
        ".laptop-layer",
        { opacity: 0, ...cfg.from },
        { opacity: 1, duration: 0.1, ease: "power1.out" },
        0.22,
      ).to(
        ".laptop-layer",
        { x: 0, y: 0, scale: 1, rotationX: 0, rotationY: 0, rotationZ: 0, duration: 0.46, ease: "power3.out" },
        0.22,
      );

      // 4. The screen lights up, the five cards arrive, then the hint.
      tl.fromTo(".screen-off", { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "power1.inOut" }, 0.58)
        .fromTo(
          ".cards [data-card]",
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, stagger: 0.02, duration: 0.1, ease: "power3.out" },
          0.6,
        )
        .fromTo(".laptop-hint", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.06 }, 0.84)
        .to({}, { duration: 0.08 }); // a short hold before the page moves on

      // ---------- Laptop page -> contact page ----------
      gsap.fromTo(
        ".laptop-outro",
        { y: 0, scale: 1, opacity: 1 },
        {
          y: portrait ? -80 : -160,
          scale: 0.86,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: document.getElementById("contact"), start: "top bottom", end: "top 25%", scrub: 0.5 },
        },
      );
    });

    // Re-measure once images and fonts have settled, so the pinned scroll
    // distance and trigger points are right even on slow connections.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    takeGoto(); // arriving from another page's Work or Contact link

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return (
    <section id="home" ref={root} className="section scene">
      {/* On wide screens these sit apart (statement under the name, projects at the
          foot); on tall screens they stack at the foot over a soft shade. */}
      <div className="hero-foot">
        <div className="hero-shade" aria-hidden />
        {/* the inner span carries the load animation, the paragraph the scroll fade */}
        <p className="hero-statement">
          <span className="hero-statement-in">
            Experimental womenswear, sculptural construction and material exploration, translated into thoughtful,
            wearable forms.
          </span>
        </p>

        {/* The four projects, reachable from the first screen without the scroll scene */}
        <nav className="hero-work" aria-label="Projects">
          <span className="hw-label">Work</span>
          <ul>
            {PROJECTS.map((p) => (
              <li key={p.id}>
                <a href={p.href}>{p.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="hero-bg">
        <img src="/figma/landing-bg.webp" alt="" />
      </div>

      <div className="stage">
        <h1
          className="hero-name cal place"
          aria-label="Vaishnavi"
          style={place({ r: -1, y: 65, h: 677.73 }, { x: 0, y: 92, w: 450 })}
        >
          {NAME.split("").map((ch, i) => (
            <span key={i} style={{ display: "contents" }}>
              {i === 5 && <span className="name-break" aria-hidden />}
              <span className="hero-char gradient-text" aria-hidden>
                {ch}
              </span>
            </span>
          ))}
        </h1>

        <div className="place idcard-wrap" style={place({ x: 1239, y: 110, k: 1 }, { x: 274, y: 196, k: 0.3 })}>
          <IdCard />
        </div>

        <img
          className="hero-woman place"
          src="/figma/woman.webp"
          alt="Vaishnavi on the phone, holding a laptop"
          style={place({ x: 510, y: 387, w: 706, h: 985 }, { x: -46, y: 318, w: 459, h: 640 })}
        />

        <div className="laptop-outro place" style={place({ x: 0, y: 0, w: 1795, h: 1204 }, { x: 0, y: 0, w: 450, h: 920 })}>
          <div id="work" className="laptop-layer" style={{ opacity: 0 }}>
            {/* Wide screens: the laptop from Figma */}
            <img src="/figma/laptop.webp" alt="" className="abs only-land" style={{ left: 225, top: 210, width: 1345.38, height: 909 }} />
            <img src="/figma/laptop-line.svg" alt="" className="abs only-land" style={{ left: 356.55, top: 227.33, width: 1081.5, height: 1.58 }} />
            {/* Tall screens: the same screen in a slim tablet frame */}
            <div className="device-bezel place only-port" style={place({}, { x: 16, y: 98, w: 418, h: 768 })} />

            <div className="screen place" style={place({ x: SCREEN.x, y: SCREEN.y, w: SCREEN.w, h: SCREEN.h }, { x: 28, y: 110, w: 394, h: 744 })} />
            <ProjectCards />
            <div className="screen-off place" style={place({ x: SCREEN.x, y: SCREEN.y, w: SCREEN.w, h: SCREEN.h }, { x: 28, y: 110, w: 394, h: 744 })} />

            <p className="laptop-hint place" style={place({ x: 1478, y: 366 }, { x: 28, y: 872 })}>
              <span className="when-hover">Click a project to open it</span>
              <span className="when-touch">Tap a project to open it</span>
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}
