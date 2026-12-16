"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassPill } from "./GlassItem";
import { scrollToTarget } from "./SmoothScroll";
import { goHome } from "./Nav";
import Lightbox, { type Shot } from "./Lightbox";
import { DIMS } from "@/lib/cosplay-dims";

/** width/height attributes for a page image, so its box is known before it loads */
const wh = (src: string) => ({ width: DIMS[src]?.[0], height: DIMS[src]?.[1] });

gsap.registerPlugin(ScrollTrigger);

const C = "/lady-macbeth/";

const CHAPTERS = [
  { id: "c-hero", label: "Lady Macbeth" },
  { id: "c-concept", label: "Concept" },
  { id: "c-mood", label: "Mood & material" },
  { id: "c-form", label: "Form exploration" },
  { id: "c-ideation", label: "Ideation" },
  { id: "c-lineup", label: "Final line-up" },
  { id: "c-tech", label: "Tech pack" },
  { id: "c-process", label: "Process" },
  { id: "c-final", label: "Final garment" },
];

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
  caption: `Form exploration · Study ${String(i + 1).padStart(2, "0")} / 32`,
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
  caption: `Final line-up · Look ${String(i + 1).padStart(2, "0")} / 09${i === 4 ? " · taken to tech pack and made" : ""}`,
  paper: true,
}));

const TECH: Shot[] = [
  { src: `${C}tech-1.webp`, alt: "Tech pack, corset top cover sheet", caption: "Corset top · Cover sheet", sheet: true },
  { src: `${C}tech-2.webp`, alt: "Tech pack, corset top centre front", caption: "Corset top · Centre front", sheet: true },
  { src: `${C}tech-3.webp`, alt: "Tech pack, corset top centre back", caption: "Corset top · Centre back", sheet: true },
  { src: `${C}tech-4.webp`, alt: "Tech pack, skirt cover sheet", caption: "Skirt · Cover sheet", sheet: true },
  { src: `${C}tech-5.webp`, alt: "Tech pack, skirt centre front", caption: "Skirt · Centre front", sheet: true },
  { src: `${C}tech-6.webp`, alt: "Tech pack, skirt centre back", caption: "Skirt · Centre back", sheet: true },
];

const STEPS = [
  {
    n: "01",
    title: "Style lines",
    text: "The lines of the bodice taped straight onto the dress form, front, side and back.",
    shots: [
      { src: `${C}proc-tape-3.webp`, alt: "Dress form with style lines taped, front", cls: "cut" },
      { src: `${C}proc-tape-2.webp`, alt: "Dress form with style lines taped, side", cls: "cut" },
      { src: `${C}proc-tape-1.webp`, alt: "Dress form with style lines taped, back", cls: "cut" },
    ],
  },
  {
    n: "02",
    title: "Patterns",
    text: "The draped shapes lifted off the form and trued into pattern pieces.",
    shots: [{ src: `${C}proc-patterns.webp`, alt: "Calico pattern pieces laid out", cls: "cut wide" }],
  },
  {
    n: "03",
    title: "Pinning",
    text: "Red fabric gathered and pinned over the bust, pleat by pleat.",
    shots: [
      { src: `${C}proc-pin-1.webp`, alt: "Pinned red pleats over the bust", cls: "" },
      { src: `${C}proc-pin-2.webp`, alt: "Pinned red pleats from the side", cls: "" },
    ],
  },
  {
    n: "04",
    title: "Hand-tacking",
    text: "The pleats tacked by hand so they hold their shape before the final stitch.",
    shots: [{ src: `${C}proc-tack.webp`, alt: "Hand-tacked red drape on the form", cls: "cut" }],
  },
  {
    n: "05",
    title: "Transparent",
    text: "A sheer corset, its panels and boning left to show through.",
    shots: [{ src: `${C}proc-transparent.webp`, alt: "Sheer black corset with beaded waist", cls: "" }],
  },
  {
    n: "06",
    title: "The bodice",
    text: "Everything brought together: the draped bust, the corset and the beading.",
    shots: [{ src: `${C}final-bodice.webp`, alt: "Finished bodice on the dress form", cls: "cut" }],
  },
];

const FINAL: Shot[] = [
  { src: `${C}final-photo.webp`, alt: "The final garment worn by the model in a dark room", caption: "Final garment · The shoot" },
  { src: `${C}final-form.webp`, alt: "The final garment on the dress form", caption: "Final garment · On the form", paper: true },
  { src: `${C}final-bodice.webp`, alt: "The bodice, close up", caption: "Final garment · Bodice", paper: true },
  { src: `${C}final-corset.webp`, alt: "The corset, close up", caption: "Final garment · Corset" },
  { src: `${C}final-skirt.webp`, alt: "The tiered tartan skirt", caption: "Final garment · Skirt", paper: true },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function Cosplay() {
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ set: Shot[]; i: number } | null>(null);
  const [chapter, setChapter] = useState(0);
  const [study, setStudy] = useState(1);
  const [copied, setCopied] = useState<string | null>(null);
  const open = useCallback((set: Shot[], i: number) => setBox({ set, i }), []);

  useEffect(() => {
    const el = root.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      // Hero: the photo is unveiled, then the title lines rise in.
      if (!reduce) {
        gsap
          .timeline({ delay: 0.1, onComplete: () => gsap.set(".hero-rise", { clearProps: "all" }) })
          .fromTo(
            ".hero-photo",
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath" },
          )
          .from(".hero-rise", { opacity: 0, y: 34, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0.45);

        // Everything marked data-rv rises in once, and rests with no transform.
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

        // The keyword map draws its arrows when it comes into view.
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

      // Horizontal galleries: the page scroll walks the track sideways.
      gsap.utils.toArray<HTMLElement>(".hscroll").forEach((sec) => {
        const track = sec.querySelector<HTMLElement>(".htrack")!;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const isForm = sec.id === "c-form";
        let still: ReturnType<typeof setTimeout> | undefined;
        gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top top",
            end: () => "+=" + dist(),
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              sec.style.setProperty("--p", self.progress.toFixed(4));
              // hover effects rest while the track slides under the pointer
              sec.setAttribute("data-moving", "");
              clearTimeout(still);
              still = setTimeout(() => sec.removeAttribute("data-moving"), 180);
              if (isForm) setStudy(Math.min(32, 1 + Math.floor(self.progress * 32)));
            },
          },
        });
      });

      // The final photo opens like a curtain as the chapter arrives.
      if (!reduce)
        gsap.fromTo(
          ".final-photo",
          { clipPath: "inset(0% 50% 0% 50%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: "#c-final", start: "top 85%", end: "top 15%", scrub: true },
          },
        );

      // Which chapter is on screen (drives the side index and the pill).
      CHAPTERS.forEach((c, i) => {
        ScrollTrigger.create({
          trigger: "#" + c.id,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setChapter(i),
        });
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
    // images arriving late change heights
    el.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    });
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  // pinned chapters sit inside a pin spacer; use the spacer's place on the page
  const topOf = (i: number) => {
    const target = document.getElementById(CHAPTERS[i].id);
    if (!target) return 0;
    const at = (target.parentElement?.classList.contains("pin-spacer") ? target.parentElement : target)!;
    return Math.round(at.getBoundingClientRect().top + window.scrollY);
  };
  const goChapter = (i: number) => scrollToTarget(topOf(i), 1.6);
  // the next chapter is the first one that starts below where the page is now
  const next = () => {
    const y = window.scrollY + 8;
    const i = CHAPTERS.findIndex((_, k) => topOf(k) > y);
    if (i >= 0) goChapter(i);
    else scrollToTarget(document.documentElement.scrollHeight, 1.6);
  };

  const copy = (code: string) => {
    navigator.clipboard?.writeText(`PANTONE ${code}`).catch(() => {});
    setCopied(code);
    setTimeout(() => setCopied((c) => (c === code ? null : c)), 1400);
  };

  return (
    <div ref={root} className="cos">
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

      {/* ---------- Hero ---------- */}
      <section id="c-hero" className="cos-hero">
        <div className="hero-text">
          <p className="eyebrow hero-rise">Fashion Cosplay · Collection</p>
          <h1 className="hero-rise">
            Lady <em>Macbeth</em>
          </h1>
          <p className="hero-lede hero-rise">
            Ambition and power drive a noblewoman into emotional ruin. A collection that follows her from regal
            dominance to psychological decay.
          </p>
          <ol className="hero-toc hero-rise">
            {CHAPTERS.slice(1).map((c, i) => (
              <li key={c.id}>
                <button onClick={() => goChapter(i + 1)}>
                  <span>{pad(i + 1)}</span>
                  {c.label}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <button className="hero-photo" onClick={() => open(FINAL, 0)} aria-label="Open the final photo">
          <img src={`${C}final-photo.webp`} {...wh(`${C}final-photo.webp`)} alt="The final garment worn by the model" fetchPriority="high" />
        </button>
      </section>

      {/* ---------- 01 Concept ---------- */}
      <section id="c-concept" className="cos-sec concept">
        <header className="chap" data-rv>
          <span className="num">01</span>
          <h2>The concept</h2>
        </header>
        <div className="concept-grid">
          <div className="concept-copy">
            <p className="big" data-rv>
              This collection is rooted in the psyche of Lady Macbeth, where ambition and power drive a noblewoman
              into emotional ruin.
            </p>
            <p data-rv>
              Inspired by Shakespeare&rsquo;s original text and 11th-century Scotland, the designs visually narrate
              her transformation, from regal dominance to psychological decay.
            </p>
            <div className="role" data-rv>
              <h3>Role in the story</h3>
              <p>
                She is Macbeth&rsquo;s wife, the Lady of Glamis, who later becomes Queen of Scotland after Macbeth
                seizes the throne.
              </p>
              <p>
                She is central to Macbeth&rsquo;s transformation from a noble warrior to a tyrannical murderer. She
                persuades him to kill King Duncan and seize the throne.
              </p>
            </div>
          </div>
          <div className="kw-map" aria-label="Keywords: Power, Ambition, Guilt, Control, Decay, Repression, Femininity">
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
              <span key={k.w} className="kw-word" style={{ left: `${k.x}%`, top: `${k.y}%` }} tabIndex={0}>
                {k.w}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 02 Mood & material ---------- */}
      <section id="c-mood" className="cos-sec mood">
        <div className="mood-dark">
          <header className="chap" data-rv>
            <span className="num">02</span>
            <h2>Mood board</h2>
          </header>
          <div className="mood-body">
            <ul className="swatches" aria-label="Colour palette">
              {SWATCHES.map((s) => (
                <li key={s.code} data-rv>
                  <button onClick={() => copy(s.code)} aria-label={`Copy Pantone ${s.code} ${s.name}`}>
                    <span className="chip" style={{ background: s.hex }} />
                    <span className="tag">
                      <b>PANTONE®</b>
                      {s.code}
                      <i>{copied === s.code ? "Copied ;)" : s.name}</i>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <button className="mood-img" onClick={() => open([{ src: `${C}mood.webp`, alt: "Mood board collage" , caption: "Mood board", dark: true }], 0)} data-rv>
              <img src={`${C}mood.webp`} {...wh(`${C}mood.webp`)} alt="Mood board: a crown, a candle-lit mirror, a dove, an hourglass, a bloodied hand, roses and a wax seal" loading="lazy" />
            </button>
          </div>
        </div>
        <div className="mood-paper">
          <header className="chap ink" data-rv>
            <span className="num">02·b</span>
            <h2>Material board</h2>
          </header>
          <button className="mat-img" onClick={() => open([{ src: `${C}material.webp`, alt: "Material board", caption: "Material board", paper: true }], 0)} data-rv>
            <img src={`${C}material.webp`} {...wh(`${C}material.webp`)} alt="Material board: red and black tartan, red satin, black satin, red lace, black feathers, beading and fabric roses" loading="lazy" />
          </button>
          <p className="note" data-rv>Tartan for Scotland, satin for the court, lace, feathers and beading for the unravelling.</p>
        </div>
      </section>

      {/* ---------- 03 Form exploration (horizontal) ---------- */}
      <section id="c-form" className="hscroll form">
        <div className="h-head">
          <header className="chap">
            <span className="num">03</span>
            <h2>Form exploration</h2>
          </header>
          <p className="counter">
            Study <b>{pad(study)}</b> / 32
          </p>
        </div>
        <div className="htrack">
          {DRAPES.map((d, i) => (
            <button key={d.src} className="drape" onClick={() => open(DRAPES, i)} aria-label={d.alt}>
              <img src={d.src} {...wh(d.src)} alt="" loading="lazy" />
              <span>{pad(i + 1)}</span>
            </button>
          ))}
        </div>
        <div className="h-progress"><i /></div>
      </section>

      {/* ---------- 04 Ideation ---------- */}
      <section id="c-ideation" className="cos-sec ideation paper">
        <header className="chap ink" data-rv>
          <span className="num">04</span>
          <h2>Ideation</h2>
          <img className="pin" src={`${C}pin.webp`} {...wh(`${C}pin.webp`)} alt="" loading="lazy" />
        </header>
        <p className="note ink" data-rv>
          Thirty sketches, from soft drapes to full court gowns. The ticks mark the ideas taken forward.
          <span className="hint-fine"> Hover to look closer, or tap to open.</span>
          <span className="hint-coarse"> Swipe across, tap to open.</span>
        </p>
        <Loupe onOpen={() => open([{ src: `${C}ideation.webp`, alt: "Ideation sketches", caption: "Ideation · 30 sketches", paper: true, pan: true }], 0)} />
      </section>

      {/* ---------- 05 Final line-up ---------- */}
      <section id="c-lineup" className="cos-sec lineup paper">
        <header className="chap ink" data-rv>
          <span className="num">05</span>
          <h2>Final line-up</h2>
        </header>
        <p className="note ink" data-rv>Nine looks in tartan, satin and black. Pick one to see it up close.</p>
        <div className="lineup-scroll" data-rv>
          <div className="lineup-strip">
            <img src={`${C}lineup.webp`} {...wh(`${C}lineup.webp`)} alt="The final line-up of nine looks" loading="lazy" />
            {LOOK_SPANS.map(([a, b], i) => (
              <button
                key={i}
                className={`look ${i === 4 ? "made" : ""}`}
                style={{ left: `${(a - PADX) * 100}%`, width: `${(b - a + 2 * PADX) * 100}%` }}
                onClick={() => open(LOOKS, i)}
                aria-label={`Look ${i + 1}`}
              >
                <img src={`${C}look-${i + 1}.webp`} {...wh(`${C}look-${i + 1}.webp`)} alt="" loading="lazy" />
                <span>{pad(i + 1)}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="made-note ink" data-rv>
          <span className="star">✦</span> Look 05 was taken to tech pack and made.
        </p>
      </section>

      {/* ---------- 06 Tech pack ---------- */}
      <section id="c-tech" className="cos-sec tech">
        <header className="chap" data-rv>
          <span className="num">06</span>
          <h2>Tech pack</h2>
        </header>
        <div className="tech-grid">
          <div className="tech-specs" data-rv>
            <div>
              <h3>Corset top</h3>
              <p>Silk organza and bridal satin</p>
              <ul>
                <li>Pleated drape</li>
                <li>Cotton-silk</li>
                <li>Panels</li>
                <li>Black stitchable boning</li>
                <li>Metal eyelets</li>
                <li>Lacing cord</li>
              </ul>
            </div>
            <div>
              <h3>Skirt</h3>
              <p>Bridal satin and tartan</p>
              <ul>
                <li>Darts</li>
                <li>Layered panels</li>
                <li>Balloon skirt</li>
              </ul>
            </div>
            <p className="meta">Women&rsquo;s wear · Sample size 32 · XS to XXL</p>
          </div>
          <div className="sheets">
            {TECH.map((t, i) => (
              <button key={t.src} className="sheet" onClick={() => open(TECH, i)} data-rv>
                <img src={t.src} {...wh(t.src)} alt={t.alt} loading="lazy" />
                <span>{t.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 07 Process (horizontal) ---------- */}
      <section id="c-process" className="hscroll process">
        <div className="h-head">
          <header className="chap">
            <span className="num">07</span>
            <h2>Process</h2>
          </header>
        </div>
        <div className="htrack">
          {STEPS.map((s, si) => {
            const set: Shot[] = s.shots.map((x) => ({ src: x.src, alt: x.alt, caption: `Process · ${s.title}`, dark: true }));
            return (
              <article key={s.n} className="step">
                <div className="step-text">
                  <span className="num">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <div className={`step-shots n${s.shots.length} ${si === 1 ? "on-black" : ""}`}>
                  {s.shots.map((x, i) => (
                    <button key={x.src} className={x.cls} onClick={() => open(set, i)} aria-label={x.alt}>
                      <img src={x.src} {...wh(x.src)} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
        <div className="h-progress"><i /></div>
      </section>

      {/* ---------- 08 Final garment ---------- */}
      <section id="c-final" className="cos-sec final">
        <header className="chap" data-rv>
          <span className="num">08</span>
          <h2>Final garment</h2>
        </header>
        <div className="final-grid">
          <div className="final-details">
            {FINAL.slice(1).map((f, i) => (
              <button key={f.src} className={`fd ${f.paper ? "light" : ""}`} onClick={() => open(FINAL, i + 1)} data-rv>
                <img src={f.src} {...wh(f.src)} alt={f.alt} loading="lazy" />
                <span>{f.caption?.split("· ")[1]}</span>
              </button>
            ))}
          </div>
          <button className="final-photo" onClick={() => open(FINAL, 0)} aria-label="Open the final photo">
            <img src={`${C}final-photo.webp`} {...wh(`${C}final-photo.webp`)} alt="The final garment worn by the model" loading="lazy" />
          </button>
        </div>
        <div className="cos-end" data-rv>
          <p>From regal dominance to psychological decay.</p>
          <GlassPill onClick={() => goHome("work")}>Back to all work</GlassPill>
        </div>
      </section>

      <footer className="about-foot cos-foot">
        <p>© 2026 Vaishnavi Bhosale. All rights reserved.</p>
      </footer>

      {box && <Lightbox shots={box.set} start={box.i} onClose={() => setBox(null)} />}
    </div>
  );
}

/** The sketch wall. With a mouse a round loupe shows the full-size drawing; on touch it scrolls sideways. */
function Loupe({ onOpen }: { onOpen: () => void }) {
  const wrap = useRef<HTMLButtonElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !wrap.current || !lens.current) return;
    const r = wrap.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    // a gentle 1.8x: the sketches were drawn at screen resolution, so more would only blur them
    const z = Math.min(1.8, 3705 / r.width);
    const L = lens.current;
    L.style.opacity = "1";
    L.style.left = `${Math.round(x)}px`;
    L.style.top = `${Math.round(y)}px`;
    L.style.backgroundSize = `${Math.round(r.width * z)}px auto`;
    L.style.backgroundPosition = `${Math.round(-x * z + L.offsetWidth / 2)}px ${Math.round(-y * z + L.offsetHeight / 2)}px`;
  };
  const leave = () => {
    if (lens.current) lens.current.style.opacity = "0";
  };
  return (
    <div className="wall-scroll" data-rv>
      <button ref={wrap} className="wall" onPointerMove={move} onPointerLeave={leave} onClick={onOpen} aria-label="Open the ideation sketches">
        <img
          src={`${C}ideation-sm.webp`}
          {...wh(`${C}ideation-sm.webp`)}
          srcSet={`${C}ideation-sm.webp 1800w, ${C}ideation.webp 3705w`}
          sizes="(max-aspect-ratio: 11/10) 1100px, 92vw"
          alt="Thirty colour sketches of gowns in red, grey, black and tartan"
          loading="lazy"
        />
        <span ref={lens} className="lens" style={{ backgroundImage: `url(${C}ideation.webp)` }} aria-hidden />
      </button>
    </div>
  );
}
