"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassPill } from "./GlassItem";
import { ChapterMenu, NextProject, nextLabel } from "./Wayfinding";
import { scrollToTarget } from "./SmoothScroll";
import { goHome } from "./Nav";
import Lightbox, { type Shot } from "./Lightbox";
import LensCard from "./LensCard";
import { DIMS } from "@/lib/casa-dims";

gsap.registerPlugin(ScrollTrigger);

/*
 * Casa Reimagined. The page is the garment: scrolling down walks House of
 * Masks and Bones from its umber bustier to its cobalt hem. Each chapter is a
 * field in one of the dress's colours, joined to the next by a scalloped edge
 * like the tiers of the skirt.
 */

const M = "/casa-media/";
const wh = (s: string) => {
  const [w, h] = DIMS[s] ?? [];
  // the aspect ratio keeps each plate's space reserved before its lazy image arrives
  return { width: w, height: h, style: w && h ? { aspectRatio: `${w} / ${h}` } : undefined };
};

const CHAPTERS = [
  { id: "c-hero", label: "Casa Reimagined" },
  { id: "c-concept", label: "Concept note" },
  { id: "c-mood", label: "Mood & silhouette" },
  { id: "c-materials", label: "Materials" },
  { id: "c-lineup", label: "The line-up" },
  { id: "c-making", label: "Pattern to garment" },
  { id: "c-garment", label: "House of Masks and Bones" },
];

/** The mind map from the concept note, in a 640 x 400 box around its centre. */
const MAP = [
  { w: "Interiors", x: 318, y: 36, path: "M318 178 C312 130 314 90 320 56" },
  { w: "Earthy", x: 150, y: 70, path: "M282 182 C240 162 222 128 226 92" },
  { w: "Bones / Scales", x: 470, y: 70, path: "M356 178 C384 146 398 118 396 92" },
  { w: "3d effects", x: 566, y: 138, path: "M420 194 C452 186 476 172 500 150" },
  { w: "Organic", x: 84, y: 196, path: "M262 210 C214 228 178 220 150 204" },
  { w: "Bio mimicry", x: 566, y: 272, path: "M398 222 C424 246 452 258 486 258" },
  { w: "Gradients", x: 104, y: 300, path: "M296 226 C290 262 262 282 214 292" },
  { w: "Panels", x: 352, y: 368, path: "M336 228 C340 280 348 308 360 338" },
];

const PALETTE = ["#c6980d", "#1b365d", "#3d4e80", "#41748d", "#697e70", "#bf9474", "#cda786", "#5c3d31"];
const SILHOUETTE = ["Soft structure", "Modern femininity", "Layered", "Sculptural"];
const SWATCHES = [
  { n: "Blush pink", c: "#d29b83" },
  { n: "Sage green", c: "#96886b" },
  { n: "Dusty rose brown", c: "#a36e58" },
  { n: "Champagne", c: "#cbac87" },
  { n: "Olive green", c: "#5f543e" },
];

/** The garment top to bottom, as the tech flats name it; x/y place the marker on the full-length photo. */
const TIERS = [
  { t: "Exterior bustier", d: "Fabric manipulation at the bust: two pleated, shell-inspired cups set into the umber.", x: 50, y: 37 },
  { t: "Paneled corset", d: "Curved panels in the extracted swatches, from blush pink and champagne to dusty rose and olive.", x: 49, y: 43.5 },
  { t: "Crystal lace", d: "Beaded crystal lace edges every tier of the skirt.", x: 47, y: 56 },
  { t: "Paneled skirt", d: "Scalloped panels in modal satin, graded from peach and sage to teal and cobalt at the hem.", x: 46, y: 67 },
];

const SHOOT = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `${M}shoot-${n}.webp`);
const SHOOT_SHOTS: Shot[] = SHOOT.map((src, i) => ({ src, alt: `House of Masks and Bones, photograph ${i + 1}`, dark: true }));

const BOARDS: Record<string, Shot> = {
  mood: { src: `${M}mood.webp`, alt: "Mood board: ammonite, shells, mosaic tile, scales, earth strata and the labels marine fantasy, bio mimicry, earthy, layered and paneled", caption: "Mood board", paper: true },
  silhouette: { src: `${M}silhouette.webp`, alt: "Silhouette board: sculpted gowns graded from sand to cobalt", caption: "Silhouette board", paper: true },
  materials: { src: `${M}materials.webp`, alt: "Material board: fabrics, embroidery hoops, beads, lace and 3D scales in blues and earth tones", caption: "Material board & exploration", pan: true },
  lineup: { src: `${M}lineup.webp`, alt: "The line-up: eleven illustrated looks in cobalt and earth tones in front of a Gaudí-style wall", caption: "The line-up, eleven looks", pan: true, paper: true },
  process: { src: `${M}process.webp`, alt: "From the illustration to the pattern, the toile on the dress form, the prototype and the final garment", caption: "Pattern, prototype, final garment", pan: true, paper: true },
  flats: { src: `${M}flats.webp`, alt: "Technical flats, front and back: exterior bustier, paneled corset, crystal lace, paneled skirt and zipper", caption: "Technical flats", paper: true },
  lace: { src: `${M}lace.webp`, alt: "Crystal lace on the five skirt fabrics, the bustier detail and the extracted fabric swatches", caption: "Crystal lace and fabric swatches", paper: true },
};

function Scallop({ from, flip }: { from: string; flip?: boolean }) {
  return <div className={`cr-scallop${flip ? " flip" : ""}`} style={{ "--from": from } as React.CSSProperties} aria-hidden />;
}

export default function Casa() {
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const stage = useRef<ScrollTrigger | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [box, setBox] = useState<{ set: Shot[]; i: number } | null>(null);
  const [chapter, setChapter] = useState(0);
  const [tier, setTier] = useState(0);
  const [playing, setPlaying] = useState(true);
  // set when the browser refuses to autoplay (iOS Low Power Mode, data saver): an animated image takes over
  const [loopImg, setLoopImg] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const open = useCallback((set: Shot[], i: number) => setBox({ set, i }), []);

  useEffect(() => {
    const el = root.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) video.current?.pause();
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.from(".cr-rise", { opacity: 0, y: 28, duration: 1, ease: "power3.out", stagger: 0.1, delay: 0.2, clearProps: "all" });
        // the mind map draws itself once, the way it was sketched
        gsap.from(".cr-map path", {
          strokeDashoffset: 260,
          duration: 1.2,
          ease: "power2.out",
          stagger: 0.07,
          scrollTrigger: { trigger: ".cr-map", start: "top 75%" },
        });
        gsap.from(".cr-map text.w", {
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          delay: 0.5,
          scrollTrigger: { trigger: ".cr-map", start: "top 75%" },
        });
      }
      CHAPTERS.forEach((c, i) => {
        ScrollTrigger.create({
          trigger: "#" + c.id,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setChapter(i),
        });
      });
      // the photo holds the screen while the marker walks down the dress, one tier per stretch of scroll;
      // each tier's note pops up beside the marker (pinned here: the page's body clips, so CSS sticky can't hold)
      const n = TIERS.length;
      stage.current = ScrollTrigger.create({
        trigger: ".cr-stage",
        start: "top top",
        end: () => "+=" + Math.round(window.innerHeight * 0.6 * n),
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => setTier(Math.min(n - 1, Math.floor(self.progress * n))),
      });
      ScrollTrigger.create({
        trigger: ".cr-foot",
        start: "top bottom-=40",
        onToggle: (self) => pill.current?.toggleAttribute("data-done", self.isActive),
      });
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.5,
        end: "max",
        onToggle: (self) => pill.current?.toggleAttribute("data-away", self.isActive),
      });
    }, el);

    // on small screens the wide boards are wider than the screen: they pan sideways as the page scrolls down,
    // so nobody has to discover a sideways swipe
    const mm = gsap.matchMedia();
    mm.add("(max-width: 900px), (max-aspect-ratio: 11/10)", () => {
      const offs: (() => void)[] = [];
      el.querySelectorAll<HTMLElement>(".cr-frieze").forEach((fr) => {
        // the page scroll sets where the board sits; a sideways swipe shifts that by the visitor's own offset
        let offset = 0;
        let set = 0;
        let touching = false;
        const max = () => Math.max(0, fr.scrollWidth - fr.clientWidth);
        const st = ScrollTrigger.create({
          trigger: fr,
          start: "top 90%",
          end: "bottom 20%",
          onUpdate: (self) => {
            if (touching) return;
            set = Math.min(max(), Math.max(0, self.progress * max() + offset));
            fr.scrollLeft = set;
          },
        });
        const onScroll = () => {
          if (Math.abs(fr.scrollLeft - set) > 1) {
            set = fr.scrollLeft;
            offset = fr.scrollLeft - st.progress * max();
          }
        };
        const down = () => (touching = true);
        const up = () => {
          touching = false;
          onScroll();
        };
        fr.addEventListener("scroll", onScroll, { passive: true });
        fr.addEventListener("touchstart", down, { passive: true });
        fr.addEventListener("touchend", up, { passive: true });
        fr.addEventListener("touchcancel", up, { passive: true });
        offs.push(() => {
          st.kill();
          fr.removeEventListener("scroll", onScroll);
          fr.removeEventListener("touchstart", down);
          fr.removeEventListener("touchend", up);
          fr.removeEventListener("touchcancel", up);
        });
      });
      return () => offs.forEach((f) => f());
    });

    document.documentElement.removeAttribute("data-intro");
    document.documentElement.setAttribute("data-ready", "");
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
      ctx.revert();
    };
  }, []);

  // the film always runs: if the browser refuses to autoplay it, show the same loop as an animated image instead
  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    v.defaultMuted = true;
    const p = v.play();
    if (p) p.catch(() => setLoopImg(true));
  }, []);

  const topOf = (i: number) => {
    const t = document.getElementById(CHAPTERS[i].id);
    return t ? Math.round(t.getBoundingClientRect().top + window.scrollY) : 0;
  };
  const goChapter = (i: number) => scrollToTarget(topOf(i), 1.6);
  const next = () => {
    const y = window.scrollY + 8;
    const i = CHAPTERS.findIndex((_, k) => topOf(k) > y);
    if (i >= 0) goChapter(i);
    else scrollToTarget(document.documentElement.scrollHeight, 1.6);
  };
  const toggleVideo = () => {
    const v = video.current;
    if (loopImg) return setPlaying((p) => !p);
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const copy = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopied(hex);
    setTimeout(() => setCopied((c) => (c === hex ? null : c)), 1400);
  };
  const goTier = (i: number) => {
    const st = stage.current;
    if (st) scrollToTarget(Math.round(st.start + ((i + 0.5) / TIERS.length) * (st.end - st.start)), 1.2);
  };
  const T = TIERS[tier];

  return (
    <div ref={root} className="cr">
      <div className="scroll-pill cos-pill" ref={pill}>
        <GlassPill onClick={next}>{nextLabel(CHAPTERS.map((c) => c.label), chapter, "casa")}</GlassPill>
      </div>

      <ChapterMenu labels={CHAPTERS.map((c) => c.label)} current={chapter} onGo={goChapter} />
      <nav className="cos-index" aria-label="Chapters">
        {CHAPTERS.map((c, i) => (
          <button key={c.id} onClick={() => goChapter(i)} aria-current={chapter === i ? "step" : undefined}>
            <span className="dot" />
            <span className="lbl">{c.label}</span>
          </button>
        ))}
      </nav>

      {/* ---------- the garment in motion ---------- */}
      <section id="c-hero" className="cr-hero">
        <video
          ref={video}
          className="cr-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={`${M}shutter-poster.webp`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="Slow shutter film of House of Masks and Bones: the model turns and the garment blurs into its colours"
        >
          <source src={`${M}shutter-540.mp4`} type="video/mp4" media="(max-width: 700px)" />
          <source src={`${M}shutter-1080.mp4`} type="video/mp4" />
        </video>
        {loopImg && <img className="cr-video" src={playing ? `${M}shutter-loop.webp` : `${M}shutter-poster.webp`} alt="" aria-hidden />}
        <div className="cr-hero-shade" aria-hidden />
        <div className="cr-hero-in">
          <h1 className="cal cr-rise">Casa Reimagined</h1>
          <p className="cr-lede cr-rise">A collection focusing on the missed details of Casa Batlló.</p>
          <ul className="cr-toc cr-rise">
            {CHAPTERS.slice(1).map((c, i) => (
              <li key={c.id}>
                <button onClick={() => goChapter(i + 1)}>{c.label}</button>
              </li>
            ))}
          </ul>
        </div>
        <button className="cr-play" onClick={toggleVideo} aria-label={playing ? "Pause the film" : "Play the film"}>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
            {playing ? (
              <path d="M5 3v10M11 3v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M5 3.2v9.6L13 8z" fill="currentColor" />
            )}
          </svg>
        </button>
        <div className="cr-scallop up" style={{ "--from": "var(--cr-umber)" } as React.CSSProperties} aria-hidden />
      </section>

      {/* ---------- concept note ---------- */}
      <section id="c-concept" className="cr-sec cr-umber">
        <div className="cr-concept">
          <div className="cr-concept-text">
            <h2 className="cal">Concept note</h2>
            <p className="cr-big">
              When Casa Batlló is mentioned, people usually think of the facade and the step well. They often forget Casa
              Batlló is more than that.
            </p>
            <p className="cr-body">
              The doors, interiors, door handles, the scales, the glass and many more details that are often overlooked.
            </p>
          </div>
          <svg className="cr-map" viewBox="0 0 640 400" role="img" aria-label="Mind map: Casa Reimagined leads to interiors, earthy, bones and scales, 3d effects, organic, bio mimicry, gradients and panels">
            <defs>
              <marker id="cr-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M1 1.5 L7.5 5 L1 8.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </marker>
            </defs>
            {MAP.map((m) => (
              <path key={m.w} d={m.path} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="260" markerEnd="url(#cr-arrow)" />
            ))}
            <text className="c" x="324" y="208" textAnchor="middle">
              Casa Reimagined
            </text>
            {MAP.map((m) => (
              <text key={m.w} className="w" x={m.x} y={m.y} textAnchor="middle">
                {m.w}
              </text>
            ))}
          </svg>
        </div>
      </section>

      {/* ---------- mood & silhouette ---------- */}
      <Scallop from="var(--cr-umber)" flip />
      <section id="c-mood" className="cr-sec cr-stone">
        <div className="cr-mood">
          <button className="cr-plate mood" onClick={() => open([BOARDS.mood, BOARDS.silhouette], 0)}>
            <img src={BOARDS.mood.src} {...wh(BOARDS.mood.src)} alt={BOARDS.mood.alt} loading="lazy" />
          </button>
          <div className="cr-palette" aria-label="Palette">
            {PALETTE.map((c) => (
              <button key={c} onClick={() => copy(c)} style={{ background: c }} aria-label={`Copy colour ${c}`}>
                <span>{copied === c ? "Copied" : c}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="cr-sil">
          <div className="cr-sil-text">
            <h2 className="cal">Silhouette</h2>
            <p className="cr-body">
              The silhouettes take inspiration from Gaudí&rsquo;s curved and flowing architecture, turning bone-like
              structures into fitted bodices and curved shapes. Soft draping, gathered fabric and rounded sections add
              volume, creating garments that follow the body while keeping a strong, sculpted look.
            </p>
            <ul className="cr-tags">
              {SILHOUETTE.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <button className="cr-plate sil" onClick={() => open([BOARDS.mood, BOARDS.silhouette], 1)}>
            <img src={BOARDS.silhouette.src} {...wh(BOARDS.silhouette.src)} alt={BOARDS.silhouette.alt} loading="lazy" />
          </button>
        </div>
      </section>

      {/* ---------- materials ---------- */}
      <Scallop from="var(--cr-stone)" />
      <section id="c-materials" className="cr-sec cr-cobalt">
        <h2 className="cal cr-h">Material board &amp; exploration</h2>
        <p className="cr-body cr-narrow">
          Facade-inspired and shell-inspired embroidery, marine fantasy and bio mimicry samples, bead exploration, modal
          satin, lace and 3D scales, in the prominent colour of the casa.
        </p>
        <div className="cr-frieze cr-wide" tabIndex={0} aria-label="Material board">
          <button className="cr-frieze-in" onClick={() => open([BOARDS.materials], 0)}>
            <img src={BOARDS.materials.src} {...wh(BOARDS.materials.src)} alt={BOARDS.materials.alt} loading="lazy" />
          </button>
        </div>
      </section>

      {/* ---------- the line-up ---------- */}
      <Scallop from="var(--cr-cobalt)" flip />
      <section id="c-lineup" className="cr-sec cr-sand">
        <h2 className="cal cr-h">The line-up</h2>
        <p className="cr-body cr-narrow">
          Eleven looks. The fifth, with its scalloped bustier and tiers of beaded lace, became House of Masks and Bones.
        </p>
        <div className="cr-frieze lineup" tabIndex={0} aria-label="The line-up">
          <button className="cr-frieze-in" onClick={() => open([BOARDS.lineup], 0)}>
            <img src={BOARDS.lineup.src} {...wh(BOARDS.lineup.src)} alt={BOARDS.lineup.alt} loading="lazy" />
            <span className="cr-chosen" aria-hidden>
              <i />
              <b>Look 5</b>
            </span>
          </button>
        </div>
      </section>

      {/* ---------- pattern to garment ---------- */}
      <Scallop from="var(--cr-sand)" />
      <section id="c-making" className="cr-sec cr-sage">
        <h2 className="cal cr-h">From pattern to garment</h2>
        <p className="cr-body cr-narrow">
          The illustration with its fabric quantities, the toile draped on the form, the skirt pattern, the prototype, and
          the final garment with fabric manipulation at the bust.
        </p>
        <div className="cr-frieze" tabIndex={0} aria-label="Pattern to garment board">
          <button className="cr-frieze-in" onClick={() => open([BOARDS.process], 0)}>
            <img src={BOARDS.process.src} {...wh(BOARDS.process.src)} alt={BOARDS.process.alt} loading="lazy" />
          </button>
        </div>
        <div className="cr-flats">
          <button className="cr-plate" onClick={() => open([BOARDS.flats, BOARDS.lace], 0)}>
            <img src={BOARDS.flats.src} {...wh(BOARDS.flats.src)} alt={BOARDS.flats.alt} loading="lazy" />
          </button>
          <div className="cr-fabric">
            <button className="cr-plate" onClick={() => open([BOARDS.flats, BOARDS.lace], 1)}>
              <img src={BOARDS.lace.src} {...wh(BOARDS.lace.src)} alt={BOARDS.lace.alt} loading="lazy" />
            </button>
            <ul className="cr-swatches" aria-label="Extracted fabric swatches">
              {SWATCHES.map((s) => (
                <li key={s.n}>
                  <span style={{ background: s.c }} />
                  {s.n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- the garment, tier by tier ---------- */}
      <Scallop from="var(--cr-sage)" flip />
      <section id="c-garment" className="cr-sec cr-studio">
        <h2 className="cal cr-h cr-title">House of Masks and Bones</h2>
        <div className="cr-stage">
          <div className="cr-figure-in">
            <img src={`${M}garment.webp`} {...wh(`${M}garment.webp`)} alt="House of Masks and Bones, full length" loading="lazy" />
            <span
              className="cr-pin"
              style={{ "--mx": `calc(50% + ${(T.x - 50) / 1.5}cqh)`, "--my": `${T.y}%` } as React.CSSProperties}
              aria-hidden
            />
            <span
              className="cr-mark"
              style={{ "--mx": `calc(50% + ${(T.x - 50) / 1.5}cqh)`, "--my": `${T.y}%`, "--px": T.x / 100, "--py": T.y / 100 } as React.CSSProperties}
              aria-hidden
            />
            <LensCard
              key={tier}
              className="cr-card"
              data-side={T.y < 50 ? "below" : "above"}
              style={{ "--mx": `calc(50% + ${(T.x - 50) / 1.5}cqh)`, "--my": `${T.y}%` } as React.CSSProperties}
            >
              <span className="cr-card-n">
                {String(tier + 1).padStart(2, "0")} / {String(TIERS.length).padStart(2, "0")}
              </span>
              <h3 className="cal">{T.t}</h3>
              <p>{T.d}</p>
            </LensCard>
            <div className="cr-dots">
              {TIERS.map((t, i) => (
                <button key={t.t} onClick={() => goTier(i)} aria-label={t.t} aria-current={tier === i || undefined} />
              ))}
            </div>
          </div>
        </div>
        <ol className="cr-sr">
          {TIERS.map((t) => (
            <li key={t.t}>
              {t.t}: {t.d}
            </li>
          ))}
        </ol>

        <div className="cr-shoot">
          {SHOOT.map((src, i) =>
            i === 2 ? (
              <div key="film" className="cr-shot film">
                {loopImg ? (
                  <img src={`${M}shutter-loop.webp`} alt="Slow shutter film of the garment" loading="lazy" />
                ) : (
                  <video autoPlay muted loop playsInline preload="none" poster={`${M}shutter-poster.webp`} aria-label="Slow shutter film of the garment">
                    <source src={`${M}shutter-540.mp4`} type="video/mp4" media="(max-width: 700px)" />
                    <source src={`${M}shutter-1080.mp4`} type="video/mp4" />
                  </video>
                )}
              </div>
            ) : (
              <button key={src} className={`cr-shot s${i + 1}`} onClick={() => open(SHOOT_SHOTS, i)}>
                <img src={src} {...wh(src)} alt={SHOOT_SHOTS[i].alt} loading="lazy" />
              </button>
            ),
          )}
        </div>
      </section>

      {/* ---------- the hem ---------- */}
      <Scallop from="var(--cr-studio)" />
      <section className="cr-sec cr-hem">
        <p className="cr-end-line cal">The details most people walk past</p>
        <NextProject current="casa" />
      </section>

      <footer className="about-foot cos-foot cr-foot">
        <p>© 2026 Vaishnavi Bhosale. All rights reserved.</p>
      </footer>

      {box && <Lightbox shots={box.set} start={box.i} onClose={() => setBox(null)} />}
    </div>
  );
}
