/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import IdCard from "./IdCard";
import ProjectCards from "./ProjectCards";
import { GlassPill } from "./GlassItem";
import { scrollToTarget } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger, CustomEase);

/** The Higgsfield clip: landing hero (woman + laptop) -> laptop front view. */
const TRANSITION_VIDEO = "/video/laptop-transition.mp4";
// Where the clip's first frame lines up with the live hero (stage px; measured
// from the name's ink in both, 0.862 scale).
const VIDEO_FIT = { x: 166.8, y: 154.5, k: 0.862 };
const NAME = "VAISHNAVI";

/**
 * Landing page + laptop transition page, as one pinned scene.
 * On load: name entry + card drop (Figma motion). On scroll: the laptop in her
 * hand turns to face you and becomes the laptop page with the five cards.
 */
export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // ---------- Load animation: name entry + card drop (from Figma motion data) ----------
  useEffect(() => {
    const ctx = gsap.context(() => {
      const frame = document.documentElement.dataset.frame;
      if (frame) return;
      const inOut = CustomEase.create("inOut", "0.36,0,0.64,1");
      const fall = CustomEase.create("fall", "0.54,0.025,0.79,0.79");
      const land = CustomEase.create("land", "0.12,0.58,0.37,1");

      // Name: per character, centre-out, 120ms stagger, 600ms each, from 58px below, blur 9px
      gsap.fromTo(
        ".hero-char",
        { y: 58, opacity: 0, filter: "blur(9px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.6,
          ease: CustomEase.create("easeOut", "0,0,0.58,1"),
          stagger: { each: 0.12, from: "center" },
        },
      );

      // Card: drops 1050px on its lanyard, overshoots and settles with a small swing (2s)
      const D = 2;
      const seg = (from: number, to: number) => (to - from) * D;
      gsap
        .timeline()
        .set(".idcard", { y: -1050, rotation: -0.35 })
        .to(".idcard", { y: -1050, duration: seg(0, 0.12), ease: inOut })
        .to(".idcard", { y: 15, duration: seg(0.12, 0.345), ease: fall })
        .to(".idcard", { y: -8, duration: seg(0.345, 0.43), ease: land })
        .to(".idcard", { y: 3, duration: seg(0.43, 0.52), ease: inOut })
        .to(".idcard", { y: -1, duration: seg(0.52, 0.62), ease: inOut })
        .to(".idcard", { y: 0, duration: seg(0.62, 0.745), ease: inOut });
      gsap
        .timeline()
        .to(".idcard", { rotation: -0.35, duration: seg(0, 0.12), ease: inOut })
        .to(".idcard", { rotation: -1.96, duration: seg(0.12, 0.345), ease: inOut })
        .to(".idcard", { rotation: 1.24, duration: seg(0.345, 0.505), ease: inOut })
        .to(".idcard", { rotation: -0.64, duration: seg(0.505, 0.66), ease: inOut })
        .to(".idcard", { rotation: 0.23, duration: seg(0.66, 0.8), ease: inOut })
        .to(".idcard", { rotation: 0, duration: seg(0.8, 0.95), ease: inOut });

      gsap.from(".hero-pill", { opacity: 0, y: 20, duration: 0.8, delay: 1.4, ease: "power2.out" });
    }, root);
    return () => ctx.revert();
  }, []);

  // ---------- Scroll transition ----------
  useEffect(() => {
    if (document.documentElement.dataset.frame) return;
    let ctx: gsap.Context | undefined;
    let objectUrl: string | undefined;
    let cancelled = false;

    const build = (useVideo: boolean) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=320%",
            pin: true,
            scrub: 0.6,
            onRefresh: (self) => {
              if (root.current) root.current.dataset.pinEnd = String(Math.round(self.end));
            },
          },
        });

        if (useVideo && video.current) {
          const v = video.current;
          // The clip opens on this same hero (name, card, her) and ends on the
          // laptop front view, so it takes over straight away and is scrubbed whole.
          // Frame 0 is framed wider than the page, so it starts scaled to sit
          // exactly over the page's name and card, then grows to fill the screen.
          gsap.set(".video-wrap", { x: VIDEO_FIT.x, y: VIDEO_FIT.y, scale: VIDEO_FIT.k });
          tl.to(".video-wrap", { opacity: 1, duration: 0.03 }, 0)
            .to([".hero-name", ".idcard", ".hero-pill", ".hero-woman"], { opacity: 0, duration: 0.03 }, 0)
            .to(".video-wrap", { x: 0, y: 0, scale: 1, duration: 0.34, ease: "power1.inOut" }, 0.03)
            .to(".hero-bg", { opacity: 0, duration: 0.3 }, 0.05)
            .to(".video-shade-late", { opacity: 1, duration: 0.06 }, 0.42);
          const proxy = { p: 0 };
          tl.to(
            proxy,
            {
              p: 1,
              duration: 0.78,
              onUpdate: () => {
                if (v.duration) v.currentTime = Math.min(v.duration - 0.04, proxy.p * v.duration);
              },
            },
            0.04,
          );
          // Its last frame already shows the cards: swap to the live page.
          tl.fromTo(".laptop-layer", { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.82)
            .to(".video-wrap", { opacity: 0, duration: 0.04 }, 0.86)
            .fromTo(".laptop-hint", { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.9)
            .to({}, { duration: 0.08 });
        } else {
          // 1. Clear the stage: name lifts away, card swings up, leaving her and the laptop.
          tl.to(".hero-char", { y: -90, opacity: 0, filter: "blur(8px)", stagger: { each: 0.01, from: "edges" }, duration: 0.1 }, 0)
            .to(".idcard", { y: -1250, rotation: 4, duration: 0.12, ease: "power1.in" }, 0)
            .to(".cards [data-card]", { opacity: 0, y: 40, duration: 0.001 }, 0)
            .to(".laptop-hint", { opacity: 0, duration: 0.001 }, 0);
          // 2. Zoom into her laptop, then the laptop swings round to a full front view.
          tl.to(".hero-woman", { scale: 2.6, duration: 0.38, ease: "power2.in" }, 0.08)
            .to(".hero-bg", { opacity: 0, scale: 1.15, duration: 0.3 }, 0.12)
            .to(".hero-woman", { opacity: 0, duration: 0.08 }, 0.4)
            .fromTo(
              ".laptop-layer",
              { opacity: 0, scale: 0.32, rotationX: 58, rotationY: -32, rotationZ: 9, y: 260 },
              { opacity: 1, scale: 1, rotationX: 0, rotationY: 0, rotationZ: 0, y: 0, duration: 0.44, ease: "power3.out" },
              0.38,
            );
          tl.set(".laptop-layer", { opacity: 1 }, 0.82);
          // 3. Cards and hint arrive on the laptop screen.
          tl.to(".cards [data-card]", { opacity: 1, y: 0, stagger: 0.015, duration: 0.06, ease: "power2.out" }, 0.88)
            .to(".laptop-hint", { opacity: 1, duration: 0.05 }, 0.95)
            .to({}, { duration: 0.05 }); // short hold before the page moves on
        }
      }, root);
      ScrollTrigger.refresh();
    };

    // Use the Higgsfield clip if it's there. Load it whole so scrubbing is smooth.
    fetch(TRANSITION_VIDEO)
      .then((r) => (r.ok ? r.blob() : Promise.reject()))
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob);
        const v = video.current!;
        v.src = objectUrl;
        v.addEventListener("loadedmetadata", () => build(true), { once: true });
        v.load();
      })
      .catch(() => build(false));

    return () => {
      cancelled = true;
      ctx?.revert();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  const scrollOn = () => {
    const y = window.scrollY;
    const end = Number(root.current?.dataset.pinEnd || 0);
    if (y < end - 10) scrollToTarget(end, 2.2);
    else scrollToTarget("#contact", 1.6);
  };

  return (
    <section id="home" ref={root} className="section scene">
      <div className="hero-bg">
        <img src="/figma/landing-bg.png" alt="" />
      </div>

      <div className="stage">
        <h1
          className="hero-name cal abs"
          aria-label="Vaishnavi"
          style={{ right: -1, top: 65, height: 677.73, fontSize: 340, letterSpacing: 5 }}
        >
          {NAME.split("").map((ch, i) => (
            <span key={i} className="hero-char gradient-text" aria-hidden>
              {ch}
            </span>
          ))}
        </h1>

        <IdCard />

        <img
          className="hero-woman abs"
          src="/figma/woman.png"
          alt="Vaishnavi on the phone, holding a laptop"
          style={{ left: 510, top: 387, width: 706, height: 985, transformOrigin: "71% 48%" }}
        />

        {/* The clip, in stage units. Its nav is covered so only the live glass nav shows. */}
        <div
          className="video-wrap abs"
          aria-hidden
          style={{ left: -172.8, top: 0, width: 2140.6, height: 1204, opacity: 0, transformOrigin: "0 0" }}
        >
          <video ref={video} className="video-layer" muted playsInline preload="auto" />
          <div className="video-shade" style={{ left: 790, top: 62, width: 556, height: 94 }} />
          {/* ...and its garbled "scroll for more" note near the end. */}
          <div className="video-shade video-shade-late" style={{ left: 140, top: 1030, width: 160, height: 160, opacity: 0 }} />
        </div>

        <div id="work" className="laptop-layer abs" style={{ inset: 0, opacity: 0 }}>
          <img
            src="/figma/laptop.png"
            alt=""
            className="abs"
            style={{ left: 225, top: 210, width: 1345.38, height: 909 }}
          />
          <img
            src="/figma/laptop-line.svg"
            alt=""
            className="abs"
            style={{ left: 356.55, top: 227.33, width: 1081.5, height: 1.58 }}
          />
          <div
            className="abs screen"
            style={{
              left: 353.53,
              top: 254.64,
              width: 1036.73,
              height: 694.23,
              borderRadius: 20.78,
              background: "linear-gradient(180deg, #f7f3eef0, #ede8dcf0)",
            }}
          />
          <ProjectCards />
          <div className="abs laptop-hint" style={{ left: 1351, top: 366 }}>
            <GlassPill tabIndex={-1} style={{ cursor: "default" }}>
              Click to open any project&lt;3
            </GlassPill>
          </div>
        </div>

        <div className="abs hero-pill" style={{ left: 80, top: 1060 }}>
          <GlassPill onClick={scrollOn}>Scroll for more ;)</GlassPill>
        </div>
      </div>
    </section>
  );
}
