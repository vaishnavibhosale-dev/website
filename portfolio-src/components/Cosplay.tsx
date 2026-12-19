"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassPill } from "./GlassItem";
import { ChapterMenu, NextProject, nextLabel } from "./Wayfinding";
import { scrollToTarget } from "./SmoothScroll";
import { goHome } from "./Nav";
import Lightbox, { type Shot } from "./Lightbox";
import { DIMS } from "@/lib/cosplay-dims";

gsap.registerPlugin(ScrollTrigger);

const C = "/lady-macbeth/";
/** width/height attributes, so each image's box is known before it loads */
const wh = (src: string) => ({ width: DIMS[src]?.[0], height: DIMS[src]?.[1] });

/** The five parts of the story, in the order the work was made. */
const ACTS = [
  { id: "act-1", title: "Concept" },
  { id: "act-2", title: "Mood and material" },
  { id: "act-3", title: "Form exploration" },
  { id: "act-4", title: "Line-up and tech pack" },
  { id: "act-5", title: "The making" },
];

/** Her seven keywords, placed around her name as on her brainstorming map. */
const KEYWORDS = [
  { w: "Power", x: 50, y: 8 },
  { w: "Ambition", x: 22, y: 17 },
  { w: "Guilt", x: 78, y: 17 },
  { w: "Control", x: 9, y: 52 },
  { w: "Decay", x: 92, y: 62 },
  { w: "Repression", x: 17, y: 86 },
  { w: "Femininity", x: 63, y: 95 },
];

const SWATCHES = [
  { code: "19-1018 TCX", name: "Ganache", hex: "#451b0d" },
  { code: "19-1554 TCX", name: "Savvy Red", hex: "#931427" },
  { code: "19-3911 TCX", name: "Black Beauty", hex: "#262628" },
];

const DRAPES: Shot[] = Array.from({ length: 32 }, (_, i) => ({
  src: `${C}drape-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Draping study ${i + 1} of 32`,
  caption: `Form exploration · study ${i + 1} of 32`,
  dark: true,
}));

/** Where each look sits across the line-up strip, as fractions of its width. */
const LOOK_SPANS = [
  [0.022, 0.117], [0.132, 0.223], [0.234, 0.298], [0.304, 0.399], [0.419, 0.513],
  [0.522, 0.622], [0.637, 0.71], [0.731, 0.833], [0.849, 0.975],
];
/** Each look's own crop reaches this far past its span on either side (30 of 4410 px). */
const PADX = 30 / 4410;
const LOOKS: Shot[] = LOOK_SPANS.map((_, i) => ({
  src: `${C}look-${i + 1}.webp`,
  alt: `Final line-up, look ${i + 1}`,
  caption: `Final line-up · look ${i + 1} of 9${i === 4 ? " · the look that was made" : ""}`,
  paper: true,
}));

const TECH: Shot[] = [
  { src: `${C}tech-1.webp`, alt: "Tech pack, corset top cover sheet", caption: "Corset top · cover sheet", sheet: true },
  { src: `${C}tech-2.webp`, alt: "Tech pack, corset top centre front", caption: "Corset top · centre front", sheet: true },
  { src: `${C}tech-3.webp`, alt: "Tech pack, corset top centre back", caption: "Corset top · centre back", sheet: true },
  { src: `${C}tech-4.webp`, alt: "Tech pack, skirt cover sheet", caption: "Skirt · cover sheet", sheet: true },
  { src: `${C}tech-5.webp`, alt: "Tech pack, skirt centre front", caption: "Skirt · centre front", sheet: true },
  { src: `${C}tech-6.webp`, alt: "Tech pack, skirt centre back", caption: "Skirt · centre back", sheet: true },
];

/** The making, written as stage directions. */
const STEPS: { dir: string; shots: { src: string; alt: string; black?: boolean }[] }[] = [
  {
    dir: "Style lines marked in tape, front, side and back.",
    shots: [
      { src: `${C}proc-tape-3.webp`, alt: "Dress form with style lines taped, front" },
      { src: `${C}proc-tape-2.webp`, alt: "Dress form with style lines taped, side" },
      { src: `${C}proc-tape-1.webp`, alt: "Dress form with style lines taped, back" },
    ],
  },
  { dir: "Shapes lifted off the form and trued into patterns.", shots: [{ src: `${C}proc-patterns.webp`, alt: "Calico pattern pieces laid out", black: true }] },
  {
    dir: "The red gathered and pinned, pleat by pleat.",
    shots: [
      { src: `${C}proc-pin-1.webp`, alt: "Pinned red pleats over the bust" },
      { src: `${C}proc-pin-2.webp`, alt: "Pinned red pleats from the side" },
    ],
  },
  { dir: "Pleats tacked by hand, so they hold.", shots: [{ src: `${C}proc-tack.webp`, alt: "Hand-tacked red drape on the form" }] },
  { dir: "The corset left sheer, its panels and boning showing.", shots: [{ src: `${C}proc-transparent.webp`, alt: "Sheer black corset with beaded waist" }] },
];

const FINAL: Shot[] = [
  { src: `${C}final-photo.webp`, alt: "The final garment worn by the model in a dark room", caption: "Final garment · the shoot" },
  { src: `${C}final-form.webp`, alt: "The final garment on the dress form", caption: "Final garment · on the form", paper: true },
  { src: `${C}final-bodice.webp`, alt: "The bodice, close up", caption: "Final garment · bodice", paper: true },
  { src: `${C}final-corset.webp`, alt: "The corset, close up", caption: "Final garment · corset" },
  { src: `${C}final-skirt.webp`, alt: "The tiered tartan skirt", caption: "Final garment · skirt", paper: true },
];

/** A pool of lamplight that follows the pointer over an element (touch keeps its resting place). */
function useLamp<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--lx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        el.style.setProperty("--ly", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      });
    };
    const leave = () => {
      el.style.removeProperty("--lx");
      el.style.removeProperty("--ly");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return ref;
}

function ActHead({ i, line, from }: { i: number; line: string; from: string }) {
  return (
    <header className="act-head">
      <h2>{ACTS[i].title}</h2>
      <blockquote>
        <p>{line}</p>
        <cite>{from}</cite>
      </blockquote>
    </header>
  );
}

export default function Cosplay() {
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const heroLamp = useLamp<HTMLButtonElement>();
  const wallLamp = useLamp<HTMLButtonElement>();
  const finalLamp = useLamp<HTMLButtonElement>();
  const [box, setBox] = useState<{ set: Shot[]; i: number } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [act, setAct] = useState(-1);
  const open = useCallback((set: Shot[], i: number) => setBox({ set, i }), []);

  useEffect(() => {
    const el = root.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap
          .timeline({ delay: 0.15 })
          .fromTo(".pb-hero .stage-photo img", { opacity: 0 }, { opacity: 1, duration: 1.6, ease: "power2.out", clearProps: "opacity" })
          .from(".pb-hero .rise", { opacity: 0, y: 18, duration: 0.9, ease: "expo.out", stagger: 0.07, clearProps: "all" }, 0.35);
      }
      // The brainstorming map draws its lines out from her name when it comes into view.
      if (!reduce) {
        const paths = gsap.utils.toArray<SVGPathElement>(".kw-map path");
        paths.forEach((p) => {
          const l = p.getTotalLength();
          gsap.set(p, { strokeDasharray: l, strokeDashoffset: l });
        });
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.inOut",
          stagger: 0.09,
          scrollTrigger: { trigger: ".kw-map", start: "top 75%", once: true },
        });
        gsap.from(".kw-word", {
          opacity: 0,
          duration: 0.6,
          stagger: 0.09,
          delay: 0.5,
          clearProps: "opacity",
          scrollTrigger: { trigger: ".kw-map", start: "top 75%", once: true },
        });
      }
      ACTS.forEach((a, i) => {
        ScrollTrigger.create({
          trigger: "#" + a.id,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setAct(i),
        });
      });
      ScrollTrigger.create({
        trigger: "#" + ACTS[0].id,
        start: "top 55%",
        onLeaveBack: () => setAct(-1),
      });
      ScrollTrigger.create({
        trigger: ".cos-foot",
        start: "top bottom-=40",
        onToggle: (self) => pill.current?.toggleAttribute("data-done", self.isActive),
      });
      // on phones and tablets the pill would sit over the text, so it rests once the hero is passed
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.5,
        end: "max",
        onToggle: (self) => pill.current?.toggleAttribute("data-away", self.isActive),
      });
    }, el);

    document.documentElement.removeAttribute("data-intro");
    document.documentElement.setAttribute("data-ready", "");
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  const topOf = (id: string) => Math.round((document.getElementById(id)?.getBoundingClientRect().top ?? 0) + window.scrollY);
  const goAct = (i: number) => scrollToTarget(topOf(ACTS[i].id), 1.6);
  const next = () => {
    const y = window.scrollY + 8;
    const i = ACTS.findIndex((a) => topOf(a.id) > y);
    if (i >= 0) goAct(i);
    else scrollToTarget(document.documentElement.scrollHeight, 1.6);
  };
  const copy = (code: string) => {
    navigator.clipboard?.writeText(`PANTONE ${code}`).catch(() => {});
    setCopied(code);
    setTimeout(() => setCopied((c) => (c === code ? null : c)), 1400);
  };

  return (
    <div ref={root} className="pb">
      <ChapterMenu labels={ACTS.map((a) => a.title)} current={act} onGo={goAct} />
      <div className="scroll-pill cos-pill" ref={pill}>
        <GlassPill onClick={next}>{nextLabel(["Lady Macbeth", ...ACTS.map((a) => a.title)], act + 1, "cosplay")}</GlassPill>
      </div>

      {/* ---------- Prologue ---------- */}
      <section className="pb-hero" aria-label="Lady Macbeth">
        <div className="hero-copy">
          <h1 className="rise">Lady Macbeth</h1>
          <p className="direction rise">Enter Lady Macbeth, alone, with a letter.</p>
          <p className="lede rise">
            A fashion cosplay collection. Ambition and power drive a noblewoman into emotional ruin. The collection follows her from regal
            dominance to psychological decay.
          </p>
          <ul className="pb-toc rise" aria-label="Parts of the project">
            {ACTS.map((a, i) => (
              <li key={a.id}>
                <button onClick={() => goAct(i)}>{a.title}</button>
              </li>
            ))}
          </ul>
        </div>
        <button ref={heroLamp} className="stage-photo lamp" onClick={() => open(FINAL, 0)} aria-label="Open the final photograph">
          <img src={`${C}final-photo.webp`} {...wh(`${C}final-photo.webp`)} alt="The final garment worn by the model, lit by one lamp" fetchPriority="high" />
        </button>
      </section>

      {/* ---------- Concept ---------- */}
      <section id="act-1" className="act">
        <ActHead i={0} line="Come, you spirits that tend on mortal thoughts, unsex me here." from="Lady Macbeth, I.v" />
        <div className="act-1-body scene">
          <div className="argument">
            <p className="pb-big">
              This collection is rooted in the psyche of Lady Macbeth, where ambition and power drive a noblewoman into
              emotional ruin.
            </p>
            <p>
              Inspired by Shakespeare&rsquo;s original text and 11th-century Scotland, the designs visually narrate her
              transformation, from regal dominance to psychological decay.
            </p>
            <h3 className="sc">Her part in the play</h3>
            <p>
              Macbeth&rsquo;s wife, the Lady of Glamis, who becomes Queen of Scotland once Macbeth seizes the throne.
              She is central to his turn from noble warrior to tyrant: she persuades him to kill King Duncan and take
              the crown.
            </p>
          </div>
          <div className="kw-map" aria-label="Brainstorming map: Power, Ambition, Guilt, Control, Decay, Repression, Femininity">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              {KEYWORDS.map((k) => {
                const cx = 50 + (k.x - 50) * 0.18;
                const cy = 52 + (k.y - 52) * 0.14;
                const ex = 50 + (k.x - 50) * 0.8;
                const ey = 52 + (k.y - 52) * 0.8;
                const mx = (cx + ex) / 2 + (ey - cy) * 0.18;
                const my = (cy + ey) / 2 - (ex - cx) * 0.18;
                return <path key={k.w} d={`M${cx} ${cy} Q${mx} ${my} ${ex} ${ey}`} />;
              })}
            </svg>
            <span className="kw-center">Lady Macbeth</span>
            {KEYWORDS.map((k) => (
              <span key={k.w} className="kw-word" style={{ left: `${k.x}%`, top: `${k.y}%` }}>
                {k.w}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Mood and material ---------- */}
      <section id="act-2" className="act">
        <ActHead i={1} line="A little water clears us of this deed." from="Lady Macbeth, II.ii" />
        <div className="act-2-body scene">
          <button
            className="pb-mood"
            onClick={() => open([{ src: `${C}mood.webp`, alt: "Mood board collage", caption: "Mood board", dark: true }], 0)}
          >
            <img src={`${C}mood.webp`} {...wh(`${C}mood.webp`)} alt="Mood board: a crown, a candle-lit mirror, a dove, an hourglass, a bloodied hand, roses and a wax seal" loading="lazy" />
            <span className="label sc">Mood board</span>
          </button>
          <div className="side">
            <ul className="chips" aria-label="Colour palette">
              {SWATCHES.map((s) => (
                <li key={s.code}>
                  <button onClick={() => copy(s.code)} aria-label={`Copy Pantone ${s.code} ${s.name}`}>
                    <span className="pb-chip" style={{ background: s.hex }} />
                    <span className="name">{copied === s.code ? "Copied" : s.name}</span>
                    <span className="code">Pantone {s.code}</span>
                  </button>
                </li>
              ))}
            </ul>
            <button
              className="material"
              onClick={() => open([{ src: `${C}material.webp`, alt: "Material board", caption: "Material board", paper: true }], 0)}
            >
              <img src={`${C}material.webp`} {...wh(`${C}material.webp`)} alt="Material board: red and black tartan, red satin, black satin, red lace, black feathers, beading and fabric roses" loading="lazy" />
              <span className="label sc">Material board</span>
            </button>
            <p className="aside">Tartan for Scotland, satin for the court, and lace, feathers and beading for the unravelling.</p>
          </div>
        </div>
      </section>

      {/* ---------- Form exploration ---------- */}
      <section id="act-3" className="act">
        <ActHead i={2} line="Nought's had, all's spent, where our desire is got without content." from="Lady Macbeth, III.ii" />
        <div className="scene">
          <h3 className="sub">
            Form exploration <span>Thirty-two draping studies</span>
          </h3>
          <div className="drapes">
            {DRAPES.map((d, i) => (
              <button key={d.src} className="pb-drape" onClick={() => open(DRAPES, i)} aria-label={d.alt}>
                <img src={d.src} {...wh(d.src)} alt="" loading="lazy" />
                <span className="pencil">{i + 1}</span>
              </button>
            ))}
          </div>

          <h3 className="sub">
            Ideation <span>Thirty sketches. The ticks mark the ones taken forward.</span>
          </h3>
          <p className="hint">
            <span className="fine">Move the lamp across the wall to read it; click to open it.</span>
            <span className="coarse">Swipe along the wall; tap to open it.</span>
          </p>
          <div className="pb-wall-scroll">
            <button
              ref={wallLamp}
              className="pb-wall lamp"
              onClick={() => open([{ src: `${C}ideation.webp`, alt: "Ideation sketches", caption: "Ideation · 30 sketches", paper: true, pan: true }], 0)}
              aria-label="Open the ideation sketches"
            >
              <img
                src={`${C}ideation-sm.webp`}
                srcSet={`${C}ideation-sm.webp 1800w, ${C}ideation.webp 3705w`}
                sizes="(max-aspect-ratio: 11/10) 1200px, 94vw"
                {...wh(`${C}ideation-sm.webp`)}
                alt="Thirty colour sketches of gowns in red, grey, black and tartan"
                loading="lazy"
              />
            </button>
          </div>
        </div>
      </section>

      {/* ---------- Line-up and tech pack ---------- */}
      <section id="act-4" className="act">
        <ActHead i={3} line="The golden round, which fate and metaphysical aid doth seem to have thee crown'd withal." from="Lady Macbeth, I.v" />
        <div className="scene">
          <h3 className="sub">
            Final line-up <span>Nine looks. Pick one to see it up close.</span>
          </h3>
          <div className="pb-lineup-scroll">
            <div className="pb-lineup-strip">
              <img src={`${C}lineup.webp`} {...wh(`${C}lineup.webp`)} alt="The final line-up of nine looks" loading="lazy" />
              {LOOK_SPANS.map(([a, b], i) => (
                <button
                  key={i}
                  className={`pb-look ${i === 4 ? "made" : ""}`}
                  style={{ left: `${(a - PADX) * 100}%`, width: `${(b - a + 2 * PADX) * 100}%` }}
                  onClick={() => open(LOOKS, i)}
                  aria-label={`Look ${i + 1}${i === 4 ? ", the look that was made" : ""}`}
                >
                  <img src={`${C}look-${i + 1}.webp`} {...wh(`${C}look-${i + 1}.webp`)} alt="" loading="lazy" />
                  <span className="n">{i + 1}</span>
                </button>
              ))}
            </div>
          </div>
          <p className="crowned">
            <svg viewBox="0 0 24 16" aria-hidden>
              <path d="M2 14h20M3 12 1.5 4l6 4.5L12 1.5l4.5 7 6-4.5L21 12Z" />
            </svg>
            Look 5 was chosen, taken to tech pack and made.
          </p>

          <h3 className="sub">
            Tech pack <span>Corset top in silk organza and bridal satin; skirt in bridal satin and tartan. Sample size 32.</span>
          </h3>
          <div className="pb-sheets">
            {TECH.map((t, i) => (
              <button key={t.src} className="pb-sheet" onClick={() => open(TECH, i)}>
                <img src={t.src} {...wh(t.src)} alt={t.alt} loading="lazy" />
                <span>{t.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- The making ---------- */}
      <section id="act-5" className="act">
        <ActHead i={4} line="Out, damned spot! out, I say!" from="Lady Macbeth, V.i" />
        <div className="scene">
          <h3 className="sub">
            The making <span>From the taped form to the finished bodice.</span>
          </h3>
          <ol className="steps">
            {STEPS.map((s, si) => {
              const set: Shot[] = s.shots.map((x) => ({ src: x.src, alt: x.alt, caption: s.dir, dark: true }));
              return (
                <li key={s.dir} className="pb-step">
                  <span className="pencil step-n" aria-hidden>
                    {si + 1}
                  </span>
                  <p className="dir">{s.dir}</p>
                  <div className={`shots n${s.shots.length}`}>
                    {s.shots.map((x, i) => (
                      <button key={x.src} className={x.black ? "on-black" : ""} onClick={() => open(set, i)} aria-label={x.alt}>
                        <img src={x.src} {...wh(x.src)} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>

          <h3 className="sub">
            The final garment <span>Draped bust, sheer corset, tiered tartan skirt.</span>
          </h3>
          <div className="pb-final">
            <button ref={finalLamp} className="pb-final-photo lamp" onClick={() => open(FINAL, 0)} aria-label="Open the final photograph">
              <img src={`${C}final-photo.webp`} {...wh(`${C}final-photo.webp`)} alt="The final garment worn by the model" loading="lazy" />
            </button>
            <div className="details">
              {FINAL.slice(1).map((f, i) => (
                <button key={f.src} className={`detail ${f.paper ? "light" : ""}`} onClick={() => open(FINAL, i + 1)}>
                  <img src={f.src} {...wh(f.src)} alt={f.alt} loading="lazy" />
                  <span>{f.caption?.split("· ")[1]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Curtain ---------- */}
      <section className="curtain" aria-label="End">
        <p className="exeunt">Exeunt.</p>
        <p className="last">From regal dominance to psychological decay.</p>
        <NextProject current="cosplay" />
      </section>

      <footer className="about-foot cos-foot">
        <p>© 2026 Vaishnavi Bhosale. All rights reserved.</p>
      </footer>

      {box && <Lightbox shots={box.set} start={box.i} onClose={() => setBox(null)} />}
    </div>
  );
}
