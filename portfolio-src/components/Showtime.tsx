"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassPill } from "./GlassItem";
import { scrollToTarget } from "./SmoothScroll";
import { goHome } from "./Nav";
import Lightbox, { type Shot } from "./Lightbox";
import { DIMS } from "@/lib/showtime-dims";

gsap.registerPlugin(ScrollTrigger);

const S = "/showtime-media/";
const wh = (s: string) => ({ width: DIMS[s]?.[0], height: DIMS[s]?.[1] });
const pad = (n: number) => String(n).padStart(2, "0");

const CHAPTERS = [
  { id: "s-hero", label: "Showtime Secrets" },
  { id: "s-concept", label: "The concept" },
  { id: "s-boards", label: "Concept & mood" },
  { id: "s-show", label: "The line-up" },
  { id: "s-behind", label: "Behind the curtain" },
];

const BRAND = ["Sensual", "Confident", "Femininity", "Bold"];
const SHOW = ["Theatrical", "Dramatic", "Playful Allure", "Vintage Circus", "Cabaret"];

const PALETTE = [
  { code: "19-3911 TCX", name: "Black Beauty", hex: "#2b2b2f" },
  { code: "19-1875 TCX", name: "Emboldened", hex: "#8b1d2c" },
  { code: "19-4049 TCX", name: "Snorkel Blue", hex: "#0f5592" },
  { code: "13-0849 TCX", name: "Habanero Gold", hex: "#fdd24b" },
];

/** The seven looks, in line-up order, with the details from the spec sheets. */
const LOOKS = [
  {
    t: "Blue satin, red lace waist",
    d: ["Bridal satin straps", "Lace", "Underwired", "Bridal satin base with lace on top", "Lace on top", "Bridal satin at the bottom", "Garter"],
  },
  {
    t: "Red lace panels",
    d: ["Bridal satin straps", "Satin ribbons", "Nude base for cups, lace on top", "Underwire", "Lace", "Ribbon", "Different panels with individual lace pane on top"],
  },
  {
    t: "Striped corset",
    d: ["Satin strap with lace", "Gem in the centre", "Underwire", "Corset with multiple panels", "Fake zipper in the centre", "Satin", "Spade-shape cut-out", "Lace trim"],
  },
  {
    t: "Harness bodysuit",
    d: ["Satin", "Gold chain", "Lace trim", "Mesh"],
  },
  {
    t: "Lace corset, blue garters",
    d: ["Satin strap", "Red cut-out on top", "Blue satin base", "Lace on top", "Lace corset panels", "Gold closure", "Garter"],
  },
  {
    t: "Halter set",
    d: ["Satin strap", "Blue satin base", "Red lace on top", "Lace trim"],
  },
  {
    t: "Black satin, red lace",
    d: ["Bridal satin straps", "Lace", "Underwired", "Bridal satin base with lace on top", "Lace on top", "Bridal satin at the bottom", "Garter"],
  },
];
const front = (i: number) => `${S}look-${i + 1}.webp`;
const back = (i: number) => `${S}back-${i + 1}.webp`;
const sheet = (i: number) => `${S}sheet-${i + 1}.webp`;
const LINEUP: Shot[] = LOOKS.map((l, i) => ({ src: front(i), alt: `Look ${pad(i + 1)}: ${l.t}`, caption: `Act ${pad(i + 1)} · ${l.t}`, paper: true }));
const BOARDS: Shot[] = [
  { src: `${S}concept-board.webp`, alt: "Concept board: lace, aerial silks, spotlights, harlequin tights and stripes", caption: "Concept board", paper: true },
  { src: `${S}mood-board.webp`, alt: "Mood board: big-top stripes, a carousel canopy, velvet curtains, lace, a checkerboard and the palette", caption: "Mood board", paper: true },
];

export default function Showtime() {
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ set: Shot[]; i: number } | null>(null);
  const [chapter, setChapter] = useState(0);
  const [look, setLook] = useState(0);
  const [turned, setTurned] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [lit, setLit] = useState(-1);
  const open = useCallback((set: Shot[], i: number) => setBox({ set, i }), []);

  useEffect(() => {
    const el = root.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (!reduce) {
        // the curtains part, then the act is announced
        gsap
          .timeline({ delay: 0.15, onComplete: () => gsap.set(".sh-rise", { clearProps: "all" }) })
          .to(".sh-curtain.l", { xPercent: -100, duration: 1.6, ease: "power3.inOut" }, 0)
          .to(".sh-curtain.r", { xPercent: 100, duration: 1.6, ease: "power3.inOut" }, 0)
          .from(".sh-rise", { opacity: 0, y: 30, duration: 0.9, ease: "power3.out", stagger: 0.1 }, 0.8);

        ScrollTrigger.batch("[data-rv]", {
          start: "top 88%",
          once: true,
          onEnter: (b) =>
            gsap.fromTo(
              b,
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity" },
            ),
        });
        gsap.set("[data-rv]", { opacity: 0 });

        // the line-up walks on stage one by one
        gsap.from(".sh-act", {
          opacity: 0,
          y: 50,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: ".sh-stage", start: "top 75%", once: true },
        });
      } else gsap.set(".sh-curtain", { display: "none" });

      CHAPTERS.forEach((c, i) => {
        ScrollTrigger.create({
          trigger: "#" + c.id,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setChapter(i),
        });
      });
      ScrollTrigger.create({
        trigger: ".sh-foot",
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

  // the spotlight follows the mouse over the stage
  const spot = (e: React.PointerEvent) => {
    const st = stage.current;
    if (!st || e.pointerType !== "mouse") return;
    const r = st.getBoundingClientRect();
    st.style.setProperty("--x", `${e.clientX - r.left}px`);
    st.style.setProperty("--y", `${e.clientY - r.top}px`);
    st.setAttribute("data-spot", "");
  };

  const copy = (p: (typeof PALETTE)[number]) => {
    navigator.clipboard?.writeText(`PANTONE ${p.code}`).catch(() => {});
    setCopied(p.code);
    setTimeout(() => setCopied((c) => (c === p.code ? null : c)), 1400);
  };

  const pick = (i: number) => {
    setLook(i);
    setTurned(false);
  };
  const L = LOOKS[look];

  return (
    <div ref={root} className="sh">
      <div className="scroll-pill cos-pill" ref={pill}>
        <GlassPill onClick={next}>Scroll for more ;)</GlassPill>
      </div>

      <nav className="cos-index" aria-label="Chapters">
        {CHAPTERS.map((c, i) => (
          <button key={c.id} onClick={() => goChapter(i)} aria-current={chapter === i ? "step" : undefined}>
            <span className="dot" />
            <span className="lbl">{c.label}</span>
          </button>
        ))}
      </nav>

      {/* ---------- Hero: the curtain rises ---------- */}
      <section id="s-hero" className="sh-hero">
        <div className="sh-valance" aria-hidden />
        <div className="sh-beam" aria-hidden />
        <div className="sh-hero-in">
          <p className="sh-eyebrow sh-rise">Lingerie collection · in collaboration with</p>
          <p className="sh-collab sh-rise">
            hunkemöller <span>×</span>
          </p>
          <h1 className="sh-rise">
            Showtime
            <br />
            <em>Secrets</em>
          </h1>
          <p className="sh-lede sh-rise">
            Bold spectacle on stage, intimate layers beneath. A lingerie collection inspired by the duality of circus
            performance and private identity.
          </p>
          <ol className="sh-toc sh-rise">
            {CHAPTERS.slice(1).map((c, i) => (
              <li key={c.id}>
                <button onClick={() => goChapter(i + 1)}>
                  <span>Act {pad(i + 1)}</span>
                  {c.label}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="sh-curtain l" aria-hidden />
        <div className="sh-curtain r" aria-hidden />
        <div className="sh-floor" aria-hidden />
      </section>

      {/* ---------- 01 concept ---------- */}
      <section id="s-concept" className="sh-sec paper">
        <header className="sh-chap" data-rv>
          <span className="num">Act 01</span>
          <h2>The concept</h2>
        </header>
        <div className="sh-concept">
          <div>
            <p className="sh-big" data-rv>
              A lingerie collection inspired by the duality of circus performance and private identity, where bold
              spectacle on stage contrasts with intimate, hidden layers beneath.
            </p>
            <p className="sh-note" data-rv>
              The collection translates circus visual drama, stripes, harnesses, spotlights and movement, into sensual,
              wearable lingerie, balancing visibility with secrecy.
            </p>
          </div>
          <div className="sh-pair" data-rv>
            <div className="sh-words">
              <p className="who">hunkemöller</p>
              <ul>
                {BRAND.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <span className="x" aria-hidden>
              ×
            </span>
            <div className="sh-words show">
              <p className="who">Showtime Secrets</p>
              <ul>
                {SHOW.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="sh-harlequin" aria-hidden />

      {/* ---------- 02 boards ---------- */}
      <section id="s-boards" className="sh-sec">
        <header className="sh-chap" data-rv>
          <span className="num">Act 02</span>
          <h2>Concept &amp; mood</h2>
        </header>
        <p className="sh-note light" data-rv>
          Lace in shadow, aerial silks, spotlights on harlequin tights, a striped big top and velvet curtains. Click a
          board to see it up close.
        </p>
        <div className="sh-boards">
          {BOARDS.map((b, i) => (
            <button key={b.src} className={`sh-board b${i}`} data-rv onClick={() => open(BOARDS, i)}>
              <img src={b.src} {...wh(b.src)} alt={b.alt} loading="lazy" />
              <span className="cap">{b.caption}</span>
            </button>
          ))}
        </div>
        <div className="sh-palette" data-rv>
          {PALETTE.map((p) => (
            <button key={p.code} onClick={() => copy(p)} aria-label={`Copy Pantone ${p.code}, ${p.name}`}>
              <span className="chip" style={{ background: p.hex }} />
              <b>{p.name}</b>
              <small>{copied === p.code ? "Copied" : `Pantone ${p.code}`}</small>
            </button>
          ))}
        </div>
      </section>

      {/* ---------- 03 line-up on stage ---------- */}
      <section id="s-show" className="sh-sec sh-show">
        <header className="sh-chap" data-rv>
          <span className="num">Act 03</span>
          <h2>The line-up</h2>
        </header>
        <p className="sh-note light" data-rv>
          Seven looks take the stage. Move the spotlight across them, and pick one to see it from behind.
        </p>
        <div
          ref={stage}
          className="sh-stage"
          onPointerMove={spot}
          onPointerLeave={() => stage.current?.removeAttribute("data-spot")}
        >
          <div className="sh-acts">
            {LOOKS.map((l, i) => (
              <button
                key={i}
                className="sh-act"
                data-lit={lit === i || undefined}
                onPointerEnter={() => setLit(i)}
                onPointerLeave={() => setLit(-1)}
                onClick={() => {
                  pick(i);
                  scrollToTarget(topOf(4), 1.4);
                }}
                aria-label={`Look ${pad(i + 1)}, ${l.t}: see it behind the curtain`}
              >
                <img src={front(i)} {...wh(front(i))} alt={`Look ${pad(i + 1)}: ${l.t}`} loading="lazy" />
                <span className="tag">
                  <i>{pad(i + 1)}</i>
                  {l.t}
                </span>
              </button>
            ))}
          </div>
          <span className="sh-dark" aria-hidden />
        </div>
      </section>

      {/* ---------- 04 behind the curtain ---------- */}
      <section id="s-behind" className="sh-sec paper sh-behind">
        <header className="sh-chap" data-rv>
          <span className="num">Act 04</span>
          <h2>Behind the curtain</h2>
        </header>
        <p className="sh-note" data-rv>
          Every look, front and back, with what it&rsquo;s made of. Turn a look around to see its secret side.
        </p>
        <div className="sh-picker" role="tablist" aria-label="Looks" data-rv>
          {LOOKS.map((l, i) => (
            <button key={i} role="tab" aria-selected={look === i} onClick={() => pick(i)} aria-label={`Look ${pad(i + 1)}, ${l.t}`}>
              <img src={front(i)} {...wh(front(i))} alt="" loading="lazy" />
              <span>{pad(i + 1)}</span>
            </button>
          ))}
        </div>
        <div className="sh-look" data-rv>
          <button
            className="sh-card"
            data-turned={turned || undefined}
            onClick={() => setTurned((t) => !t)}
            aria-label={turned ? "Show the front" : "Turn the look around"}
          >
            <span className="face f">
              <img key={front(look)} src={front(look)} {...wh(front(look))} alt={`Look ${pad(look + 1)} from the front`} />
            </span>
            <span className="face b">
              <img key={back(look)} src={back(look)} {...wh(back(look))} alt={`Look ${pad(look + 1)} from the back`} />
            </span>
          </button>
          <div className="sh-spec">
            <p className="sh-eyebrow ink">
              Look {pad(look + 1)} / {pad(LOOKS.length)}
            </p>
            <h3>{L.t}</h3>
            <ul>
              {L.d.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <div className="sh-actions">
              <button className="sh-btn" onClick={() => setTurned((t) => !t)}>
                {turned ? "Show the front" : "Turn around"} <span aria-hidden>↻</span>
              </button>
              <button
                className="sh-btn ghost"
                onClick={() => open([{ src: sheet(look), alt: `Spec sheet for look ${pad(look + 1)}`, caption: `Look ${pad(look + 1)} · spec sheet`, paper: true }], 0)}
              >
                Spec sheet
              </button>
              <button className="sh-btn ghost" onClick={() => open(LINEUP, look)}>
                Full size
              </button>
            </div>
            <div className="sh-steps">
              <button onClick={() => pick((look + LOOKS.length - 1) % LOOKS.length)} aria-label="Previous look">
                ←
              </button>
              <button onClick={() => pick((look + 1) % LOOKS.length)} aria-label="Next look">
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- curtain call ---------- */}
      <section className="sh-sec sh-end">
        <div className="sh-valance" aria-hidden />
        <p className="sh-eyebrow" data-rv>
          Curtain call
        </p>
        <h2 data-rv>Visibility, balanced with secrecy.</h2>
        <div className="cos-end" data-rv>
          <GlassPill onClick={() => goHome("work")}>Back to all work</GlassPill>
        </div>
      </section>

      <footer className="about-foot cos-foot sh-foot">
        <p>© 2026 Vaishnavi Bhosale. All rights reserved.</p>
      </footer>

      {box && <Lightbox shots={box.set} start={box.i} onClose={() => setBox(null)} />}
    </div>
  );
}
