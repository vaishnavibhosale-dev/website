/* eslint-disable @next/next/no-img-element */
"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassPill } from "./GlassItem";
import { ChapterMenu, NextProject, nextLabel } from "./Wayfinding";
import { scrollToTarget } from "./SmoothScroll";
import Lightbox, { type Shot } from "./Lightbox";
import { makeRig, type Rig } from "./PuppetCage";
import DIMS from "@/lib/wow-dims.json";

gsap.registerPlugin(ScrollTrigger);

const PuppetCage = dynamic(() => import("./PuppetCage"), { ssr: false });

const M = "/wow-media/";
const wh = (k: string) => {
  const d = (DIMS as Record<string, number[]>)[k];
  return d ? { width: d[0], height: d[1] } : {};
};

/* ---------- the chapters, and what the puppet does in each ----------
   face: which of the cage's eight faces turns to the visitor. x: where the puppet hangs
   (-1 left, 1 right); the text takes the other side. field: the ground. */
type Field = "ink" | "navy" | "slate" | "paper" | "ox" | "stage";
type Key = Partial<Rig> & { field: Field; ty?: number };
const CHAPTERS: { id: string; label: string; key: Key }[] = [
  { id: "pt-hero", label: "Puppet of Tech", key: { field: "ink", photo: 1, build: 0, organza: 0, face: 0, x: 0, zoom: 0.98, y: -0.02, ty: -0.02 } },
  { id: "pt-brief", label: "The brief", key: { field: "navy", photo: 0, build: 1, organza: 1, face: 1, x: 1, zoom: 1.02 } },
  { id: "pt-concept", label: "The concept", key: { field: "ink", photo: 0, build: 1, organza: 1, face: 2, x: -1, zoom: 1, cables: 0 } },
  { id: "pt-mood", label: "Mood and palette", key: { field: "slate", photo: 0, build: 1, organza: 1, face: 3, x: 1, zoom: 1, cables: 0 } },
  { id: "pt-boards", label: "Silhouette and material", key: { field: "navy", photo: 0, build: 1, organza: 1, face: 4, x: -1, zoom: 1 } },
  { id: "pt-sketch", label: "Sketches", key: { field: "paper", photo: 0, build: 1, organza: 0.7, face: 5, x: 1, zoom: 0.45, y: 0.33, ty: 0.3 } },
  { id: "pt-structure", label: "Structure", key: { field: "paper", photo: 0, build: 1, organza: 0.6, face: 6, x: -1, zoom: 1.15, y: 0 } },
  { id: "pt-joint", label: "The joints", key: { field: "ox", photo: 0, build: 1, organza: 0.5, face: 7, x: 1, zoom: 1.55, y: -0.04 } },
  { id: "pt-top", label: "The top", key: { field: "ink", photo: 0, build: 1, organza: 0.8, face: 8, x: -1, zoom: 1.05, y: 0, cables: 0, sleeve: 1 } },
  { id: "pt-shoot", label: "Photoshoot", key: { field: "stage", photo: 0, build: 1, organza: 1, face: 8, x: 0, zoom: 1, y: 1.25, ty: 1.25, cables: 0, sleeve: 1 } },
  { id: "pt-final", label: "Final garment", key: { field: "ink", photo: 1, build: 1, organza: 1, face: 8, x: 0, zoom: 1.08, y: 0.05, ty: 0.17, cables: 0, sleeve: 1 } },
];
const FIELDS: Record<Field, [number, number, number]> = {
  ink: [17, 23, 39],
  navy: [49, 62, 89],
  slate: [72, 82, 103],
  paper: [236, 237, 232],
  ox: [139, 0, 39],
  stage: [36, 40, 48],
};
const NUM = ["photo", "build", "organza", "cables", "sleeve", "face", "x", "y", "zoom", "ty"] as const;
/** ty: on phones and portrait tablets the puppet hangs higher, in the space above the text */
const DEFAULTS: Record<string, number> = { cables: 0, sleeve: 0, y: 0, ty: 0.2 };

/* ---------- her words, from the jury review ---------- */
const BRIEF =
  "Take the concept of fashion and push its limitations within a world that is experimental, radical, and unorthodox. Create a work of wearable art that is unconventional and breaks new ground through form and structure.";
const FLOW = ["Inspiration", "Concept and narrative", "Visual language", "Design development", "Execution"];
const WORDS = ["Dependency", "Restricted", "Unseen", "Force", "Strings"];
const PALETTE = ["#000000", "#313e59", "#485267", "#929a9d", "#ffffff"];
const ATTEMPTS = ["Fevicol", "Fabric glue", "Wood glue", "Feviquick", "Metal wire", "Glue gun", "Wrapping the joints in glue"];

const shot = (k: string, alt: string, caption?: string, paper = false): Shot => ({ src: M + k + ".webp", alt, caption, paper });
const SKETCHES: Shot[] = [
  shot("s1", "Sketch: a tiered white skirt with a black panel, two figures", "Sketches", true),
  shot("s2", "Sketch: black dress crossed with cords and a flared hem", "Sketches", true),
  shot("s3", "Sketch: a long black gown with corded sleeves", "Sketches", true),
  shot("s4", "Sketch: a white wired top and short flared skirt, line drawing", "Sketches", true),
  shot("s6", "Sketch: a caged crinoline with a corset, front and back", "Sketches", true),
  shot("s7", "Sketch: a structured white top over a navy pleated skirt", "Sketches", true),
  shot("s8", "Sketch: a black dress in a white lattice of strings", "Sketches", true),
  shot("s9", "Sketch: three looks with sculpted white tiered skirts", "Sketches", true),
  shot("s10", "Sketch: three striped layered looks in black and grey", "Sketches", true),
];
const FINAL_SKETCH = shot("final-sketch", "Final sketch: the lantern skirt and cable halter, front and back", "Final sketch", true);
const PROCESS: Shot[] = [
  shot("pattern-a", "Pattern draft for the cage panels", "Process", true),
  shot("pattern-b", "Pattern draft for one long cage panel", "Process", true),
];
const STRUCTURE: Shot[] = [
  shot("paper-panels", "Paper panels laid out on the cutting table", "Panels taped up for paper prototype"),
  shot("paper-proto", "The paper prototype being fitted on the dress form", "Fitted on the form"),
  shot("bamboo-panels", "One bamboo structure panel lying flat", "Bamboo structure panels"),
];
const JOINTS: Shot[] = [
  shot("tubes", "Black and red heat shrinking tubes", "Heat shrinking tubes used in electricals"),
  shot("joint", "A joint made from heat shrink tubes", "Joint made using 8mm and 5mm tubes"),
  shot("joint-on", "Two bamboo sticks joined with a black heat shrink joint", "Execution"),
];
const BUILD: Shot[] = [
  shot("painted", "A bundle of hand painted blue-grey bamboo sticks", "Hand painted bamboo sticks"),
  shot("taped", "Close-up of joints secured with masking tape", "Securing loose joints with masking tape"),
  shot("structure", "The finished bamboo cage on the dress form", "Final structure"),
];
const TOP: Shot[] = [
  shot("cable-coil", "A coil of white cable", "White cables", true),
  shot("cables-bench", "White cables being flattened with a hammer on the workbench", "Flattened out so it can be sewn"),
  shot("flat-before", "One white cable before flattening", "Before", true),
  shot("flat-after", "The same cable flattened at the end", "Flattened", true),
  shot("sew-a", "Sewing a cable onto the base fabric under the machine lamp", "Each cable is sewn individually"),
  shot("sew-b", "A bundle of cables at the sewing machine", "Each cable is sewn individually"),
  shot("bust", "Cables attached over the grey base on the dress form", "First attached to the base, then the bust"),
];
const PANTS: Shot[] = [
  shot("pants", "The grey denim shorts on the dress form", "And the pants, the bottom underneath"),
  shot("pants-front", "Grey denim shorts, front", "Front"),
  shot("pants-back", "Grey denim shorts, back", "Back"),
];
/* the photoshoot: the trio first, then each look hung on its own string */
const SHOOT_TRIO = shot("shoot-trio", "Three models in Puppet of Tech hang on marionette strings before a dark curtained stage, each in a different pose");
const SHOOT: Shot[] = [
  shot("shoot-reach", "A model in Puppet of Tech leans forward on strings, one arm reaching ahead, the other trailing"),
  shot("shoot-front", "A model in Puppet of Tech hangs facing front, arms held out by strings at the wrists, head tipped back"),
  shot("shoot-arch", "A model in Puppet of Tech arches back on strings, one arm curved over her head"),
];
const FINAL: Shot[] = [
  shot("photo-front", "Puppet of Tech, front: a cable halter, grey corset and organza-covered bamboo lantern skirt", "Final garment, front"),
  shot("photo-back", "Puppet of Tech, back: the cables gathered at the neck and laced down the corset", "Final garment, back"),
];

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function Plate({ s, onOpen, className = "", sizes }: { s: Shot; onOpen: () => void; className?: string; sizes?: string }) {
  const k = s.src.replace(M, "").replace(".webp", "");
  return (
    <figure className={`pt-plate ${s.paper ? "is-paper" : ""} ${className}`}>
      <button type="button" onClick={onOpen} aria-label={`Open: ${s.alt}`}>
        <img src={s.src} alt={s.alt} {...wh(k)} loading="lazy" decoding="async" sizes={sizes} />
      </button>
      {s.caption && <figcaption>{s.caption}</figcaption>}
    </figure>
  );
}

/** White cables you can pluck: the strings of the top, hanging in a row. */
function Cables() {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = svg.current!;
    const paths = Array.from(el.querySelectorAll("path"));
    const N = paths.length;
    const off = new Float32Array(N), vel = new Float32Array(N);
    let px = -1, py = 0, raf = 0, live = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      let busy = false;
      for (let i = 0; i < N; i++) {
        const x = 20 + (i * 560) / (N - 1);
        if (px >= 0) {
          const d = x - px;
          if (Math.abs(d) < 28) vel[i] += (Math.sign(d || 1) * (28 - Math.abs(d)) * 0.9 - off[i]) * 0.08;
        }
        vel[i] += -off[i] * 0.06;
        vel[i] *= 0.9;
        off[i] += vel[i];
        if (Math.abs(off[i]) + Math.abs(vel[i]) > 0.02) busy = true;
        const cy = 40 + py * 300;
        paths[i].setAttribute("d", `M${x} 0 Q${x + off[i] * 2} ${cy} ${x} 340`);
      }
      raf = busy || live ? requestAnimationFrame(draw) : 0;
    };
    const move = (e: PointerEvent) => {
      if (reduce) return;
      const r = el.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width) * 600;
      py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      live = true;
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const leave = () => {
      px = -1;
      live = false;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <svg ref={svg} className="pt-cables" viewBox="0 0 600 340" role="img" aria-label="A row of white cables. Move across them to pluck them.">
      {Array.from({ length: 22 }, (_, i) => {
        const x = 20 + (i * 560) / 21;
        return <path key={i} d={`M${x} 0 Q${x} 170 ${x} 340`} />;
      })}
    </svg>
  );
}

export default function PuppetOfTech() {
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const rig = useRef<Rig>(makeRig());
  const [box, setBox] = useState<{ set: Shot[]; i: number } | null>(null);
  const [chapter, setChapter] = useState(0);
  const [gl, setGl] = useState<boolean | null>(null);
  const [turned, setTurned] = useState(false);
  const [cut, setCut] = useState<"" | "cutting" | "restrung">("");
  const heroFall = useRef({ n: 0, t: 0, down: false });
  const open = useCallback((set: Shot[], i: number) => setBox({ set, i }), []);
  const turnRef = useRef(0);

  /* scroll drives the puppet: every frame, blend the chapter keys across the section edges */
  useEffect(() => {
    const el = root.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tall = window.matchMedia("(max-aspect-ratio: 11/10), (max-width: 760px)");
    let tops: number[] = [];
    let ends: number[] = [];
    let footTop = 1e9;
    const measure = () => {
      tops = CHAPTERS.map((c) => {
        const t = document.getElementById(c.id);
        return t ? t.getBoundingClientRect().top + window.scrollY : 0;
      });
      const ft = document.querySelector(".pt-foot");
      footTop = ft ? ft.getBoundingClientRect().top + window.scrollY : 1e9;
      ends = CHAPTERS.map((c) => {
        const t = document.getElementById(c.id);
        return t ? t.getBoundingClientRect().bottom + window.scrollY : 0;
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    const val = (k: (typeof NUM)[number], i: number) => ((CHAPTERS[i].key as unknown as Record<string, number>)[k] ?? DEFAULTS[k] ?? 0) as number;
    const blended: Record<string, number> = {};
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const vh = window.innerHeight;
      const y = window.scrollY;
      const R = rig.current;
      const isTall = tall.matches;
      // blend weights at every section edge
      const mix = tops.slice(1).map((b, i) => (i === 0 ? smooth(vh * 0.04, b, y) : smooth(b - vh * 0.4, b + vh * 0.15, y + vh * 0.5)));
      NUM.forEach((k) => {
        let v = val(k, 0);
        mix.forEach((m, i) => (v += (val(k, i + 1) - val(k, i)) * m));
        blended[k] = v;
        if (k !== "ty") (R as unknown as Record<string, number>)[k] = v;
      });
      // the joints: oxblood while nothing holds, then the sleeves go on as you read on
      const j = CHAPTERS.findIndex((c) => c.id === "pt-joint");
      const jf = (y + vh * 0.5 - tops[j]) / Math.max(1, ends[j] - tops[j]);
      const sleeve = smooth(0.42, 0.8, jf);
      R.sleeve = Math.max(R.sleeve, sleeve);
      R.red = smooth(-0.1, 0.12, jf) * (1 - sleeve);
      R.turn = turnRef.current;
      if (isTall) {
        R.x = 0;
        R.y = blended.ty;
      }
      // at the end the puppeteer lifts the puppet away, up out of the frame, and the next project comes up
      R.y += smooth(footTop - vh * 0.3, footTop + vh * 0.25, y + vh * 0.5) * 1.15;

      // the ground
      let c = [...FIELDS[CHAPTERS[0].key.field]];
      mix.forEach((m, i) => {
        const a = FIELDS[CHAPTERS[i].key.field], b = FIELDS[CHAPTERS[i + 1].key.field];
        c = c.map((v, n) => v + (b[n] - a[n]) * m);
      });
      R.ink = Math.min(1, Math.max(0, (c[0] - 60) / (236 - 60)));
      el.style.setProperty("--pt-ground", `rgb(${c.map((v) => Math.round(v)).join(",")})`);
    };
    raf = requestAnimationFrame(tick);

    // the visitor's hand holds the strings
    const hand = (e: PointerEvent) => {
      if (reduce) return;
      rig.current.hx = (e.clientX / window.innerWidth) * 2 - 1;
      rig.current.hy = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", hand, { passive: true });

    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.from(".pt-rise", { opacity: 0, y: 28, duration: 1.1, ease: "expo.out", stagger: 0.09, delay: 0.25 });
        // each panel is lowered in on its string
        gsap.utils.toArray<HTMLElement>(".pt-drop").forEach((p) => {
          gsap.from(p, {
            y: -60,
            opacity: 0,
            rotate: gsap.utils.random(-2.5, 2.5),
            transformOrigin: "50% 0%",
            duration: 1.2,
            ease: "elastic.out(1, 0.6)",
            scrollTrigger: { trigger: p, start: "top 85%", once: true },
          });
        });
        // nothing worked: each attempt is struck out in turn
        gsap.utils.toArray<HTMLElement>(".pt-attempt").forEach((a) => {
          gsap.fromTo(
            a.querySelector(".strike"),
            { scaleX: 0 },
            { scaleX: 1, ease: "none", scrollTrigger: { trigger: a, start: "top 70%", end: "top 52%", scrub: 0.6 } },
          );
        });
        // what worked: the tube slides over the joint and shrinks onto it
        gsap
          .timeline({ scrollTrigger: { trigger: ".pt-shrink", start: "top 75%", end: "center 45%", scrub: 0.8 } })
          .fromTo(".pt-shrink .tube", { x: 150 }, { x: 0, ease: "power2.out", duration: 1 })
          .fromTo(".pt-shrink .tube", { scaleY: 1.7 }, { scaleY: 1, ease: "power2.inOut", duration: 0.6 })
          .fromTo(".pt-shrink .heat", { opacity: 0 }, { opacity: 1, duration: 0.3, yoyo: true, repeat: 1 }, "<");
      }
      CHAPTERS.forEach((c, i) =>
        ScrollTrigger.create({ trigger: "#" + c.id, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setChapter(i) }),
      );
      // a puppet dropped in the hero is strung up again once the visitor scrolls on
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.35,
        end: "max",
        onEnter: () => {
          if (!heroFall.current.down) return;
          heroFall.current.down = false;
          const r = rig.current;
          gsap.to(r, { cut: 0, duration: reduce ? 0 : 1.2, ease: "power3.out", overwrite: true });
        },
      });
      ScrollTrigger.create({
        trigger: "#pt-final",
        start: "top 40%",
        end: "bottom 75%",
        onToggle: (s) => el.toggleAttribute("data-final", s.isActive),
      });
      ScrollTrigger.create({
        trigger: ".pt-foot",
        start: "top bottom-=40",
        onToggle: (s) => pill.current?.toggleAttribute("data-done", s.isActive),
      });
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.5,
        end: "max",
        onToggle: (s) => pill.current?.toggleAttribute("data-away", s.isActive),
      });
    }, el);

    document.documentElement.removeAttribute("data-intro");
    document.documentElement.setAttribute("data-ready", "");
    const refresh = () => {
      ScrollTrigger.refresh();
      measure();
    };
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", hand);
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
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

  /* the finale: turn the garment, or cut its strings */
  const turnTo = (back: boolean) => {
    setTurned(back);
    gsap.to(turnRef, { current: back ? Math.PI : 0, duration: 1.4, ease: "power3.inOut" });
  };
  const drag = useRef<{ x: number; t: number } | null>(null);
  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, t: turnRef.current };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    gsap.killTweensOf(turnRef);
    turnRef.current = drag.current.t + ((e.clientX - drag.current.x) / 260) * Math.PI * 0.5;
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    // settle on the nearer side
    const half = Math.round(turnRef.current / Math.PI);
    setTurned(half % 2 !== 0);
    gsap.to(turnRef, { current: half * Math.PI, duration: 0.9, ease: "power3.out" });
  };
  /* three clicks in the hero cut the strings: the puppet drops, and stays down until the visitor scrolls on */
  const onHeroClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    const f = heroFall.current;
    if (f.down) return;
    const now = performance.now();
    f.n = now - f.t < 900 ? f.n + 1 : 1;
    f.t = now;
    if (f.n < 3) return;
    f.n = 0;
    f.down = true;
    gsap.to(rig.current, { cut: 1, duration: 1.1, ease: "power2.in", overwrite: true });
  };
  const cutStrings = () => {
    if (cut === "cutting") return;
    setCut("cutting");
    const r = rig.current;
    const o = { v: 0 };
    gsap
      .timeline({ onUpdate: () => (r.cut = o.v) })
      .to(o, { v: 1, duration: 1.1, ease: "power2.in" })
      .to(o, { v: 0, duration: 2.2, ease: "power3.inOut", delay: 0.9 })
      .call(() => setCut("restrung"));
  };
  return (
    <div ref={root} className="pt">
      <div className="pt-ground" aria-hidden />
      {gl !== false && <PuppetCage rig={rig} onReady={setGl} />}

      <div className="scroll-pill cos-pill" ref={pill}>
        <GlassPill onClick={next}>{nextLabel(CHAPTERS.map((c) => c.label), chapter, "wow")}</GlassPill>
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

      {/* ---------- the puppet on its strings ---------- */}
      <section id="pt-hero" className="pt-hero" data-field="ink" onClick={onHeroClick}>
        <h1 className="pt-title" aria-label="Puppet of Tech">
          <span className="pt-rise">Puppet</span>
          <span className="pt-rise">of Tech</span>
        </h1>
        {gl === false && <img className="pt-fallback" src={M + "cut-front.webp"} alt="" {...wh("cut-front")} />}
        <div className="pt-hero-foot">
          <p className="pt-lede pt-rise">
            Wearable art for the World of WearableArt 2026 Avant-garde brief. A puppet appears alive and in control, yet every movement is
            guided by an unseen force.
          </p>
          <p className="pt-hint pt-rise">
            <span className="mouse">Move your cursor. You&rsquo;re holding the strings.</span>
            <span className="touch">Drag across the screen. You&rsquo;re holding the strings.</span>
          </p>
        </div>
      </section>

      {/* ---------- 1. the brief ---------- */}
      <section id="pt-brief" className="pt-sec side-l" data-field="navy">
        <div className="pt-col">
          <h2 className="pt-h pt-drop">The brief</h2>
          <blockquote className="pt-brief pt-drop">
            <p>{BRIEF}</p>
            <footer>World of WearableArt, 2026 section themes: Avant-garde</footer>
          </blockquote>
          <div className="pt-approach pt-drop">
            <h3>Approach</h3>
            <p className="big">Concept driven + Silhouette driven</p>
            <ol className="pt-flow" aria-label="Flow">
              {FLOW.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- 2. the concept ---------- */}
      <section id="pt-concept" className="pt-sec side-r" data-field="ink">
        <div className="pt-col">
          <h2 className="pt-h pt-drop">Puppet of Tech</h2>
          <div className="pt-essay">
            <p className="pt-drop">
              <strong>People fought for freedom for generations, the freedom to think, choose, and live independently.</strong> Yet today, that
              freedom is not being taken from us. We are giving it up, quietly, often without even realising it.
            </p>
            <p className="pt-drop">
              With new technology arriving every day, we are slowly forgetting how to function on our own. Being constantly absorbed by screens
              and directed by devices has become normal. We reach for technology not only for information, but for decisions. We stop and ask
              before we think.
            </p>
            <p className="pt-pull pt-drop">
              Want to write a mail or apologise? <em>The words come from AI.</em>
            </p>
            <p className="pt-drop">
              Unsure what to eat, buy, or wear? Endless scrolling decides for us. Choice no longer comes from instinct or personal judgment, but
              from recommendations, trends, and what is already approved by the system.
            </p>
            <p className="pt-drop">
              This project uses the classic idea of puppetry to describe that shift.{" "}
              <strong>A puppet appears alive and in control, yet every movement is guided by an unseen force.</strong> It does not resist the
              strings but rather adapts to them.
            </p>
            <p className="pt-drop">
              <strong>Today, artificial intelligence becomes the new puppeteer.</strong> Control operates through both tangible strings: devices,
              screens, interfaces and intangible ones: algorithms, data, prompts, and predictions. There is no visible hand pulling us, only
              systems quietly guiding us forward.
            </p>
            <p className="pt-drop">
              We are not forced into this role. We accept it because it feels easy, efficient, and familiar. Autonomy is not removed; it is slowly
              replaced.
            </p>
            <p className="pt-pull pt-drop">
              Freedom still exists in theory, but in practice <em>survives only as an illusion.</em>
            </p>
            <p className="pt-drop">Slowly but steadily, we are learning how to move, think, and decide within limits designed for us.</p>
          </div>
        </div>
      </section>

      {/* ---------- 3. mood and palette ---------- */}
      <section id="pt-mood" className="pt-sec side-l" data-field="slate">
        <div className="pt-col">
          <h2 className="pt-h pt-drop">Mood and palette</h2>
          <ul className="pt-words" aria-label="Keywords">
            {WORDS.map((w, i) => (
              <li key={w} className="pt-drop" style={{ "--len": `${36 + ((i * 29) % 70)}px` } as React.CSSProperties}>
                {w}
              </li>
            ))}
          </ul>
          <Plate s={shot("mood", "Mood board: a figure bound in cords, a face lit by a phone, a circuit board and a robot hand", "Mood board")} onOpen={() => open([shot("mood", "Mood board: a figure bound in cords, a face lit by a phone, a circuit board and a robot hand", "Mood board")], 0)} className="pt-drop wide" />
          <ul className="pt-swatches pt-drop" aria-label="Palette">
            {PALETTE.map((p) => (
              <li key={p} style={{ "--c": p } as React.CSSProperties}>
                <span className="chip" />
                <span className="hex">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 4. silhouette and material ---------- */}
      <section id="pt-boards" className="pt-sec side-r" data-field="navy">
        <div className="pt-col">
          <h2 className="pt-h pt-drop">Silhouette and material</h2>
          {[
            shot("silhouette", "Silhouette board: sculptural avant-garde garments, cages, crinolines and structured shapes", "Silhouette board", true),
            shot("material", "Material board: reflective cord, glowing wire cages, pleated and knotted textures, lattice gloves", "Material board"),
          ].map((s, i, set) => (
            <Plate key={s.src} s={s} onOpen={() => open(set, i)} className="pt-drop wide" />
          ))}
        </div>
      </section>

      {/* ---------- 5. sketches ---------- */}
      <section id="pt-sketch" className="pt-sec pt-sketch" data-field="paper">
        <div className="pt-col">
          <h2 className="pt-h pt-drop">Sketches</h2>
          <p className="pt-note pt-drop">Nine pages of sketches, then the final sketch: the lantern skirt and the cable halter, front and back.</p>
        </div>
        <ul className="pt-lineup" aria-label="Sketches">
          {SKETCHES.map((s, i) => (
            <li key={s.src} className="pt-hang" style={{ "--d": `${(i % 4) * 0.4}s`, "--l": `${30 + ((i * 41) % 60)}px` } as React.CSSProperties}>
              <Plate s={s} onOpen={() => open(SKETCHES, i)} />
            </li>
          ))}
        </ul>
        <div className="pt-final-sketch">
          <Plate s={FINAL_SKETCH} onOpen={() => open([FINAL_SKETCH, ...PROCESS], 0)} className="pt-drop" />
          <div className="pt-process pt-drop">
            <h3 className="pt-script">Process</h3>
            <div className="pt-pair">
              {PROCESS.map((s, i) => (
                <Plate key={s.src} s={s} onOpen={() => open([FINAL_SKETCH, ...PROCESS], i + 1)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 6. structure ---------- */}
      <section id="pt-structure" className="pt-sec side-r" data-field="paper">
        <div className="pt-col">
          <h2 className="pt-h pt-drop">Structure</h2>
          <p className="pt-note pt-drop">The cage was cut in paper first, taped up and fitted on the form, then rebuilt in bamboo, panel by panel.</p>
          <div className="pt-grid3">
            {STRUCTURE.map((s, i) => (
              <Plate key={s.src} s={s} onOpen={() => open(STRUCTURE, i)} className="pt-drop" />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 7. the joints ---------- */}
      <section id="pt-joint" className="pt-sec side-l" data-field="ox">
        <div className="pt-col">
          <h2 className="pt-h pt-drop">Biggest issue</h2>
          <p className="pt-script big pt-drop">how to join the bamboo sticks???</p>
          <ul className="pt-attempts" aria-label="What was tried">
            {ATTEMPTS.map((a) => (
              <li key={a} className="pt-attempt">
                <span>{a}</span>
                <i className="strike" aria-hidden />
              </li>
            ))}
          </ul>
          <p className="pt-shout">But nothing worked.</p>

          <h3 className="pt-script big worked">What worked?</h3>
          <p className="pt-answer">Heat shrinking tubes used in electricals.</p>
          <figure className="pt-shrink" aria-label="A heat shrink tube slides over the joint of two bamboo sticks and shrinks onto it">
            <svg viewBox="0 0 420 200" aria-hidden>
              <line className="stick" x1="20" y1="150" x2="210" y2="100" />
              <line className="stick" x1="210" y1="100" x2="400" y2="40" />
              <line className="stick" x1="210" y1="100" x2="230" y2="190" />
              <g className="heat">
                <circle cx="210" cy="100" r="46" />
              </g>
              <g transform="translate(210 100) rotate(-15)">
                <g className="tube">
                  <rect x="-38" y="-11" width="76" height="22" rx="6" />
                </g>
              </g>
            </svg>
            <figcaption>Joint made using 8mm and 5mm tubes</figcaption>
          </figure>
          <div className="pt-grid3">
            {JOINTS.map((s, i) => (
              <Plate key={s.src} s={s} onOpen={() => open(JOINTS, i)} className="pt-drop" />
            ))}
          </div>
          <div className="pt-grid3">
            {BUILD.map((s, i) => (
              <Plate key={s.src} s={s} onOpen={() => open(BUILD, i)} className="pt-drop" />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 8. the top ---------- */}
      <section id="pt-top" className="pt-sec side-r" data-field="ink">
        <div className="pt-col">
          <h2 className="pt-h pt-drop">
            <span className="pt-wait">But wait!</span> What about the top???
          </h2>
          <Cables />
          <p className="pt-note pt-drop">
            White cables, flattened out so they can be sewn. Each cable is sewn individually: first attached to the base, then the bust.
          </p>
          <div className="pt-top-grid">
            {TOP.map((s, i) => (
              <Plate key={s.src} s={s} onOpen={() => open(TOP, i)} className={`pt-drop t${i}`} />
            ))}
          </div>
          <h3 className="pt-script">and the pants / bottom underneath</h3>
          <div className="pt-grid3">
            {PANTS.map((s, i) => (
              <Plate key={s.src} s={s} onOpen={() => open(PANTS, i)} className="pt-drop" />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 9. the photoshoot: the puppeteer lifts the cage away and the garment is worn ---------- */}
      <section id="pt-shoot" className="pt-shoot" data-field="stage">
        <div className="pt-shoot-head">
          <h2 className="pt-h pt-drop">Photoshoot</h2>
          <p className="pt-note pt-drop">The garment worn, on strings.</p>
        </div>
        <Plate s={SHOOT_TRIO} onOpen={() => open([SHOOT_TRIO, ...SHOOT], 0)} className="pt-shoot-trio pt-drop" sizes="(max-width: 760px) 100vw, 90vw" />
        <ul className="pt-shoot-row" aria-label="Photoshoot looks">
          {SHOOT.map((s, i) => (
            <li key={s.src} className="pt-shoot-hang" style={{ "--d": `${i * 0.7}s`, "--l": `${[70, 150, 40][i]}px` } as React.CSSProperties}>
              <Plate s={s} onOpen={() => open([SHOOT_TRIO, ...SHOOT], i + 1)} />
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- 10. the final garment ---------- */}
      <section id="pt-final" className="pt-final" data-field="ink">
        <h2 className="pt-h">Final garment</h2>
        <div
          className="pt-turn"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          aria-hidden
        />
        {gl === false && (
          <div className="pt-final-photos">
            {FINAL.map((s, i) => (
              <Plate key={s.src} s={s} onOpen={() => open(FINAL, i)} />
            ))}
          </div>
        )}
        <div className="pt-final-bar">
          <div className="glass">
            <button type="button" className="glass-item" onClick={() => turnTo(!turned)} aria-pressed={turned}>
              {turned ? "Turn to the front" : "Turn to the back"}
            </button>
            <button type="button" className="glass-item" onClick={() => open(FINAL, turned ? 1 : 0)}>
              See the photo
            </button>
            <button type="button" className="glass-item" onClick={cutStrings} disabled={cut === "cutting"}>
              Cut the strings
            </button>
          </div>
          <p className="pt-epilogue" aria-live="polite" data-show={cut === "restrung" || undefined}>
            Autonomy is not removed; it is slowly replaced.
          </p>
        </div>
      </section>

      <div className="pt-foot">
        <NextProject current="wow" />
      </div>

      {box && <Lightbox shots={box.set} start={box.i} onClose={() => setBox(null)} />}
    </div>
  );
}
