"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassPill } from "./GlassItem";
import { ChapterMenu, NextProject, nextLabel } from "./Wayfinding";
import { scrollToTarget } from "./SmoothScroll";
import { goHome } from "./Nav";
import Lightbox, { type Shot } from "./Lightbox";
import { DIMS } from "@/lib/blanco-dims";

gsap.registerPlugin(ScrollTrigger);

const B = "/blanco-media/";
const src = (n: string) => `${B}${n}.webp`;
/** width/height attributes, so each image's box is known before it loads */
const wh = (s: string) => ({ width: DIMS[s]?.[0], height: DIMS[s]?.[1] });
const pad = (n: number) => String(n).padStart(2, "0");

const CHAPTERS = [
  { id: "b-hero", label: "Blanco" },
  { id: "b-shirt", label: "White shirt collection" },
  { id: "b-research", label: "Order book research" },
  { id: "b-motif", label: "The koi motif" },
  { id: "b-looks", label: "Koi collection" },
  { id: "b-craft", label: "Craft & materials" },
  { id: "b-store", label: "The store" },
  { id: "b-retail", label: "Catalogues & floor" },
  { id: "b-casual", label: "Casualwear section" },
  { id: "b-shoot", label: "Billing & shoot" },
  { id: "b-papers", label: "On paper" },
];

/* ---------- content ---------- */

const SKETCHES: Shot[] = [
  { src: src("lineup"), alt: "Initial sketches of the white shirt line", caption: "Initial sketches · the full line", paper: true },
  { src: src("det1"), alt: "Detail sketches: cut-and-sew, fabric manipulation, box pleats", caption: "Details · cut-and-sew, fabric manipulation, box pleats", paper: true },
  { src: src("det2"), alt: "Detail sketches: embroidery placement and trims", caption: "Details · embroidery placement and trims", paper: true },
];

const RESEARCH = [
  { k: "Observe", t: "Order books", d: "Recurring requests across three to four years." },
  { k: "Notice", t: "Customer preferences", d: "Details that return often enough to guide choices." },
  { k: "Test", t: "White shirt collection", d: "Checked against what customers really order." },
  { k: "Rethink", t: "Not viable for the market", d: "The collection needed a new direction." },
];

const REQUESTS = ["French cuff", "Statement button", "Yoke alteration", "Long collars", "Piping", "Hand painting"];
const CATEGORIES = ["Classics", "Work wear formal", "Casual", "Creative"];

/** Points on the shirt drawing (536 x 662) where each requested detail sits. */
const DETAILS = [
  { n: "Piping", x: 279, y: 400 },
  { n: "Contrasting collars", x: 300, y: 82 },
  { n: "Unique buttons", x: 267, y: 230 },
  { n: "Cufflinks", x: 486, y: 535 },
  { n: "Embroidered initials", x: 353, y: 292 },
];

const MOTIF: Shot[] = [
  { src: src("logo"), alt: "The Blanco wordmark", caption: "Motif board: the Blanco wordmark as the starting point", paper: true },
  { src: src("motif"), alt: "The Blanco b evolving into a koi", caption: "The “b” evolves into a koi", paper: true },
  { src: src("buttons"), alt: "Koi button designs", caption: "Button design" },
  { src: src("refboard"), alt: "Reference board agreed with Pranav", caption: "References agreed with Pranav", paper: true },
  { src: src("flats"), alt: "Technical flats of the koi shirts", caption: "Technical flats for the tailors", paper: true },
];

type Look = { id: string; cat: "Classics" | "Creative" | "Casual"; name: string; n: number; note: string };
const LOOKS: Look[] = [
  { id: "c1", cat: "Classics", name: "Pintucked mandarin", n: 3, note: "Beaded wave embroidery on a mandarin collar, pintucks running either side of the placket, and shell buttons." },
  { id: "c2", cat: "Classics", name: "Navy contrast collar", n: 4, note: "A woven navy collar, a pocket with navy-bound corners and a pen slot, and a koi embroidered on the cuff." },
  { id: "c3", cat: "Classics", name: "Organic shell buttons", n: 3, note: "A clean band collar fastened with irregular shell buttons on loops, and a tonal mermaid monogram at the hem." },
  { id: "c4", cat: "Classics", name: "Embroidered raglan", n: 3, note: "Raglan seams traced in navy piping, with beaded koi embroidery across both shoulders." },
  { id: "r1", cat: "Creative", name: "Scale yoke", n: 3, note: "Beaded scale embroidery across the shoulder yoke, edged in lapis beads, on a button-down collar." },
  { id: "r2", cat: "Creative", name: "Painted koi sleeve", n: 3, note: "A koi painted and beaded down the sleeve, its tail curling onto the cuff beside orange buttons." },
  { id: "r3", cat: "Creative", name: "Piped collar, koi emblem", n: 6, note: "Blue piping on the collar and French cuffs, with a mirrored koi emblem on the chest and cuffs." },
  { id: "r4", cat: "Creative", name: "Ombré placket", n: 6, note: "A hand-embroidered placket that fades from indigo to white, with koi on the French cuffs." },
  { id: "k1", cat: "Casual", name: "Camp collar, short sleeve", n: 3, note: "A relaxed camp collar with beaded koi bands on the sleeve hems." },
  { id: "k2", cat: "Casual", name: "Utility overshirt", n: 6, note: "Patch pockets and seams traced in blue piping, with koi embroidery on the shoulder and cuff." },
  { id: "k3", cat: "Casual", name: "Slit-placket raglan", n: 5, note: "A band collar with a slit placket, raglan seams piped in blue and koi embroidery at the shoulders and cuffs." },
];
const lookSrc = (l: Look, i: number) => `${B}looks/${l.id}-${i}.webp`;
const lookShots = (l: Look): Shot[] =>
  Array.from({ length: l.n }, (_, i) => ({
    src: lookSrc(l, i),
    alt: i ? `Detail ${i} of ${l.name}` : l.name,
    caption: i ? `${l.name} · detail ${i}` : `${l.name} · ${l.cat}`,
  }));

const CRAFT = ["Customer brief", "Quick sketch & design", "Tailoring & karigar work", "Garment progress & delivery"];

const MATERIAL: (Shot & { t: string; d: string })[] = [
  { src: src("p039"), alt: "Thaan entries in a register", t: "Thaan data entry", d: "Fabric information is recorded through thaan entries." },
  { src: src("p040"), alt: "Stock entries on the store computer", t: "Stock movement", d: "Incoming, outgoing and used stock is entered with reference numbers." },
  { src: src("p041"), alt: "Fabric scraps sorted for reuse", t: "Resourceful reuse", d: "Scraps become piping and under-collar details." },
];

const WALLS = [
  {
    t: "Trousers & German textiles",
    img: "p042",
    items: [
      { n: "Fabric brands", d: "Anecdote (India), Roger Laviale (New York), Huddersfield (England), Alumo (97% cotton)", p: "", x: 49, y: 13 },
      { n: "Trousers", d: "Top shelf, left", p: "7.5k", x: 22, y: 30 },
      { n: "German textiles", d: "Top shelf, right", p: "7–15k", x: 69, y: 30 },
      { n: "Printed fabrics", d: "Lower shelf, left", p: "5k", x: 23, y: 70 },
      { n: "Lower shelf fabrics", d: "Beside the lounge", p: "7.5k", x: 78, y: 76 },
    ],
  },
  {
    t: "Chinos, bundis & suiting",
    img: "p043",
    items: [
      { n: "Chinos", d: "Left rack, top", p: "", x: 11, y: 40 },
      { n: "Bundi", d: "Left rack, lower", p: "", x: 12, y: 68 },
      { n: "Old stock for winters", d: "Inside the blue cabinet", p: "", x: 45, y: 66 },
      { n: "Suiting", d: "Right rack", p: "35k", x: 86, y: 80 },
    ],
  },
  {
    t: "Shirting",
    img: "p044",
    items: [
      { n: "Shirt fabrics", d: "Top shelf", p: "", x: 40, y: 30 },
      { n: "Printed shirts", d: "Lower shelf · 5k on sale, regular 6k", p: "5–6k", x: 42, y: 75 },
    ],
  },
  {
    t: "German fabrics, Alumo & Shiro",
    img: "p045",
    items: [
      { n: "German fabrics", d: "Top shelf", p: "7.5k", x: 36, y: 30 },
      { n: "Alumo", d: "From Switzerland · lower shelf", p: "18k", x: 25, y: 73 },
      { n: "Shiro", d: "Stacked on the right", p: "8k", x: 62, y: 62 },
    ],
  },
];

const PRICES: [string, number, number?][] = [
  ["Printed fabrics", 5],
  ["Printed shirts", 5, 6],
  ["Trousers", 7.5],
  ["German fabrics", 7.5],
  ["German textiles", 7, 15],
  ["Shiro", 8],
  ["Alumo", 18],
  ["Suiting", 35],
];
const PMAX = 36;

const TAKEAWAYS = [
  "Design from customer preferences without losing a clear point of view.",
  "Communicate quickly and clearly in a working environment.",
  "Respect the knowledge and craft of karigars.",
  "Stay aware of materials, stock and resourceful use.",
  "See how bespoke connects design, making and service.",
];

const CATALOGUES = [
  { k: "suits", t: "Blanco Suits", id: "1LynKWx3pmBHk9FCuPIK" },
  { k: "nawabi", t: "Nawabi", id: "hrsYMQv8PCgGsw4Reg0U" },
  { k: "indo", t: "Indo Western", id: "1juYbj1QSJCxIcJeuy7h" },
];

const FLOOR: Shot[] = ["p049", "p047", "p053", "p051", "p048", "p052"].map((n, i) => ({
  src: src(n),
  alt: `The store floor after a rearrangement, view ${i + 1}`,
  caption: "Visual merchandising · the floor is reset every other week",
}));

const CASUAL: Shot[] = ["p057", "p059", "p064", "p058"].map((n, i) => ({
  src: src(n),
  alt: `The casualwear section, view ${i + 1}`,
  caption: "The casualwear section",
}));

const FLOW = [
  ["Identify", "Style and distinctive details"],
  ["Record", "Available sizes"],
  ["Prepare", "The datasheet"],
  ["Print", "The price tag"],
  ["Tag & organise", "The garment in the casualwear section"],
];

const TAGS: Shot[] = [
  { src: src("datasheet"), alt: "A style datasheet with details and sizes", caption: "The datasheet", paper: true },
  ...["p062", "p063", "p066", "p067"].map((n, i) => ({ src: src(n), alt: `Datasheets, tags and billing, view ${i + 1}`, caption: "From datasheet to shop floor" })),
];

const SHOOT = {
  bts: ["p070", "p072", "p073", "p071"].map((n, i) => ({ src: src(n), alt: `Behind the scenes of the styling shoot, ${i + 1}`, caption: "Behind the scenes" })),
  fin: [
    ...["p074", "p075"].map((n, i) => ({ src: src(n), alt: `A styled look from the shoot, ${i + 1}`, caption: "Final output" })),
    { src: src("grid"), alt: "Blanco's Instagram grid with the shoot", caption: "Final output · on Blanco's grid" },
  ],
} satisfies Record<string, Shot[]>;

const PAPERS: Shot[] = [
  { src: src("offer"), alt: "Offer letter from Blanco Bespoke", caption: "Offer letter", paper: true },
  { src: src("reco"), alt: "Letter of recommendation from Pranav Bhagwat", caption: "Letter of recommendation", paper: true },
  { src: src("cert"), alt: "Certificate of internship, June to August 2026", caption: "Certificate of internship · June – August 2026", paper: true },
];

/* ---------- the page ---------- */

export default function Blanco() {
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ set: Shot[]; i: number } | null>(null);
  const [chapter, setChapter] = useState(0);
  const [detail, setDetail] = useState(0);
  const [filter, setFilter] = useState<"All" | Look["cat"]>("All");
  const [look, setLook] = useState(0);
  const [view, setView] = useState(0);
  const [wall, setWall] = useState(0);
  const [pin, setPin] = useState(-1);
  const [cat, setCat] = useState(0);
  const [bookOn, setBookOn] = useState(false);
  const [shoot, setShoot] = useState<"bts" | "fin">("bts");
  const open = useCallback((set: Shot[], i: number) => setBox({ set, i }), []);
  const book = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLButtonElement>(null);
  const lens = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap
          .timeline({ delay: 0.1, onComplete: () => gsap.set(".bl-rise", { clearProps: "all" }) })
          .fromTo(
            ".bl-hero-photo",
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath" },
          )
          .from(".bl-rise", { opacity: 0, y: 34, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0.45);

        // everything marked data-rv rises in once, and rests with no transform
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

        // the price bars grow when the ladder comes into view
        gsap.from(".bl-ladder .bar", {
          scaleX: 0,
          transformOrigin: "0 50%",
          duration: 1,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: ".bl-ladder", start: "top 80%", once: true },
        });
      }

      // the sketch rail: page scroll walks it sideways (wide screens only)
      const mm = gsap.matchMedia();
      mm.add("(min-aspect-ratio: 11/10) and (min-width: 901px)", () => {
        const sec = el.querySelector<HTMLElement>(".bl-hscroll")!;
        const track = sec.querySelector<HTMLElement>(".bl-htrack")!;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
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
            onUpdate: (self) => sec.style.setProperty("--p", self.progress.toFixed(4)),
          },
        });
      });

      // which chapter is on screen (drives the side index)
      CHAPTERS.forEach((c, i) => {
        ScrollTrigger.create({
          trigger: "#" + c.id,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setChapter(i),
        });
      });
      ScrollTrigger.create({
        trigger: ".bl-foot",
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

    // the catalogues load only when they come near
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setBookOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    if (book.current) io.observe(book.current);

    document.documentElement.removeAttribute("data-intro");
    document.documentElement.setAttribute("data-ready", "");

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      io.disconnect();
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
  const next = () => {
    const y = window.scrollY + 8;
    const i = CHAPTERS.findIndex((_, k) => topOf(k) > y);
    if (i >= 0) goChapter(i);
    else scrollToTarget(document.documentElement.scrollHeight, 1.6);
  };

  /* look explorer */
  const shown = LOOKS.map((_, i) => i).filter((i) => filter === "All" || LOOKS[i].cat === filter);
  const L = LOOKS[look];
  const pickLook = (i: number) => {
    setLook(i);
    setView(0);
  };
  const stepLook = (d: number) => {
    const p = Math.max(0, shown.indexOf(look));
    pickLook(shown[(p + d + shown.length) % shown.length]);
  };
  const pickFilter = (f: typeof filter) => {
    setFilter(f);
    if (f !== "All" && LOOKS[look].cat !== f) pickLook(LOOKS.findIndex((l) => l.cat === f));
  };
  // a magnifier follows the mouse over the look photo
  const moveLens = (e: React.PointerEvent) => {
    const st = stage.current;
    const ln = lens.current;
    const img = st?.querySelector("img");
    if (!st || !ln || !img || e.pointerType !== "mouse" || !img.naturalWidth) return;
    const r = img.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) return st.removeAttribute("data-zoom");
    const s = st.getBoundingClientRect();
    const Z = 2.6;
    st.setAttribute("data-zoom", "");
    ln.style.left = `${e.clientX - s.left}px`;
    ln.style.top = `${e.clientY - s.top}px`;
    ln.style.backgroundImage = `url(${img.currentSrc || img.src})`;
    ln.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
    ln.style.backgroundPosition = `${-x * Z + ln.offsetWidth / 2}px ${-y * Z + ln.offsetHeight / 2}px`;
  };
  const swipe = useRef<number | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || box) return;
      const r = document.getElementById("b-looks")?.getBoundingClientRect();
      if (!r || r.top > innerHeight * 0.5 || r.bottom < innerHeight * 0.5) return;
      e.preventDefault();
      stepLook(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const W = WALLS[wall];
  const P = W.items[pin];
  const wallZoom = P
    ? (() => {
        const S = 1.7;
        const tx = Math.max(-(S - 1) * 100, Math.min(0, 50 - P.x * S));
        const ty = Math.max(-(S - 1) * 100, Math.min(0, 50 - P.y * S));
        return `translate(${tx}%, ${ty}%) scale(${S})`;
      })()
    : "none";

  return (
    <div ref={root} className="bl">
      <div className="scroll-pill cos-pill" ref={pill}>
        <GlassPill onClick={next}>{nextLabel(CHAPTERS.map((c) => c.label), chapter, "blanco")}</GlassPill>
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

      {/* ---------- Hero ---------- */}
      <section id="b-hero" className="bl-hero">
        <div className="bl-hero-text">
          <p className="eyebrow bl-rise">Summer internship · Blanco Bespoke &amp; Retail</p>
          <h1 className="bl-rise">
            Two months
            <br />
            at <em>Blanco</em>
          </h1>
          <p className="lede bl-rise">
            From the cutting table of a bespoke menswear house to its shop floor: how customer preference becomes
            design, craft and service.
          </p>
          <dl className="bl-meta bl-rise">
            <div>
              <dt>Where</dt>
              <dd>Blanco, Law College Road, Pune</dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>June – August 2026</dd>
            </div>
            <div>
              <dt>Month one</dt>
              <dd>Blanco Bespoke · design</dd>
            </div>
            <div>
              <dt>Month two</dt>
              <dd>Blanco Retail · operations</dd>
            </div>
          </dl>
          <div className="bl-parts bl-rise">
            <button onClick={() => goChapter(1)}>
              <span>Part I</span>Inside bespoke
            </button>
            <button onClick={() => goChapter(7)}>
              <span>Part II</span>From product to retail
            </button>
          </div>
        </div>
        <div className="bl-hero-photo">
          <img src={src("store")} {...wh(src("store"))} alt="The Blanco store front in Pune" fetchPriority="high" />
        </div>
      </section>

      {/* ---------- Part I ---------- */}
      <header className="bl-part" data-rv>
        <span className="roman">Part I</span>
        <div>
          <h2>Month one: inside bespoke</h2>
          <p>
            How design decisions move through a live bespoke environment, from customer preferences and quick
            communication to tailoring, craftsmanship and material awareness.
          </p>
        </div>
      </header>

      {/* 01 white shirt collection */}
      <section id="b-shirt" className="bl-sec">
        <header className="chap" data-rv>
          <span className="num">01</span>
          <h2>The white shirt collection</h2>
        </header>
        <div className="bl-two">
          <div>
            <p className="big" data-rv>
              The collection that got me the internship. It&rsquo;s built on &ldquo;The Butterfly Effect&rdquo;: a
              minor change can alter everything around it, so one small detail changes the whole shirt.
            </p>
            <p className="note" data-rv>
              Blanco asked me to keep developing it.
            </p>
          </div>
          <button className="bl-fig paper" data-rv onClick={() => open([{ src: src("mood"), alt: "Moodboard: The Butterfly Effect", caption: "Moodboard · The Butterfly Effect", paper: true }], 0)}>
            <img src={src("mood")} {...wh(src("mood"))} alt="Moodboard: The Butterfly Effect" loading="lazy" />
            <span className="cap">Moodboard · The Butterfly Effect</span>
          </button>
        </div>
      </section>

      <section className="bl-hscroll" aria-label="From sketch to line-up">
        <div className="bl-hhead">
          <span className="num">01 · continued</span>
          <h3>From sketch to line-up</h3>
          <p>Scroll to move along the sketches. Tap any drawing to see it full size.</p>
        </div>
        <div className="bl-htrack">
          {SKETCHES.map((s, i) => (
            <button key={s.src} className="bl-sketch" onClick={() => open(SKETCHES, i)}>
              <img src={s.src} {...wh(s.src)} alt={s.alt} loading="lazy" />
              <span className="cap">{s.caption}</span>
            </button>
          ))}
        </div>
        <span className="bl-hbar" aria-hidden />
      </section>

      {/* 02 research */}
      <section id="b-research" className="bl-sec paper">
        <header className="chap" data-rv>
          <span className="num">02</span>
          <h2>Three to four years of order books</h2>
        </header>
        <p className="note" data-rv>
          Before taking the collection further, I went through three to four years of Blanco&rsquo;s order books and
          custom preferences to see what customers actually ask for.
        </p>
        <div className="bl-research">
          <ol className="bl-steps">
            {RESEARCH.map((r, i) => (
              <li key={r.k} data-rv className={i === 3 ? "turn" : undefined}>
                <span className="k">{r.k}</span>
                <b>{r.t}</b>
                <small>{r.d}</small>
              </li>
            ))}
          </ol>
          <button className="bl-fig" data-rv onClick={() => open([{ src: src("order"), alt: "A page from Blanco's order books", caption: "The order books" }], 0)}>
            <img src={src("order")} {...wh(src("order"))} alt="A page from Blanco's order books" loading="lazy" />
          </button>
        </div>

        <div className="bl-gaps">
          <div className="gap" data-rv>
            <span className="tag">Gap found</span>
            <h3>The demand for elevated formalwear</h3>
            <p>Most shirts are either corporate or fashion-trendy. There is nothing in between.</p>
          </div>
          <div className="gap" data-rv>
            <span className="tag">Gap found</span>
            <h3>The &ldquo;Indian fit&rdquo; gap</h3>
            <p>Shirts are cut on Western body blocks: tight on the stomach and huge on the shoulders.</p>
          </div>
          <div className="gap" data-rv>
            <h3>Repeated requests</h3>
            <ul className="chips">
              {REQUESTS.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="gap" data-rv>
            <h3>Collection categories</h3>
            <ul className="chips">
              {CATEGORIES.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bl-details" data-rv>
          <div>
            <span className="eyebrow ink">Customer-led detail</span>
            <h3>Details customers ask for</h3>
            <p>The recurring preferences that shaped the collection&rsquo;s details. Choose one to find it on the shirt.</p>
            <div className="list" role="group" aria-label="Details">
              {DETAILS.map((d, i) => (
                <button key={d.n} aria-pressed={detail === i} onClick={() => setDetail(i)}>
                  {d.n}
                </button>
              ))}
            </div>
          </div>
          <div className="shirt">
            <div className="in">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${B}shirt.svg`} width={536} height={662} alt="Line drawing of a shirt" />
            {DETAILS.map((d, i) => (
              <button
                key={d.n}
                className="hs"
                aria-label={d.n}
                data-on={detail === i || undefined}
                style={{ left: `${(d.x / 536) * 100}%`, top: `${(d.y / 662) * 100}%` }}
                onClick={() => setDetail(i)}
              />
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 motif */}
      <section id="b-motif" className="bl-sec">
        <header className="chap" data-rv>
          <span className="num">03</span>
          <h2>A motif for Blanco, made with its founder</h2>
        </header>
        <p className="big" data-rv>
          The research showed my white shirt collection wasn&rsquo;t viable for Blanco&rsquo;s market. Together with the
          founder, Pranav Bhagwat, we decided to develop a motif for the brand instead, inspired by the koi and its
          serenity.
        </p>
        <div className="bl-motif">
          {MOTIF.map((m, i) => (
            <button key={m.src} className={`bl-fig m${i} ${m.paper ? "paper" : ""}`} data-rv onClick={() => open(MOTIF, i)}>
              <img src={m.src} {...wh(m.src)} alt={m.alt} loading="lazy" />
              <span className="cap">{m.caption}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 04 looks */}
      <section id="b-looks" className="bl-sec bl-looks">
        <header className="chap" data-rv>
          <span className="num">04</span>
          <h2>Eleven shirts, look by look</h2>
        </header>
        <p className="note" data-rv>
          The final koi collection, garment by garment: classics, creative and casual. Pick a look, hover the photo
          to inspect the work up close, and open any detail.
        </p>
        <div className="bl-filters" role="tablist" aria-label="Category">
          {(["All", "Classics", "Creative", "Casual"] as const).map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} onClick={() => pickFilter(f)}>
              {f} <span>{f === "All" ? LOOKS.length : LOOKS.filter((l) => l.cat === f).length}</span>
            </button>
          ))}
        </div>
        <div className="bl-rail" role="listbox" aria-label="Looks">
          {shown.map((i) => (
            <button key={LOOKS[i].id} role="option" aria-selected={look === i} onClick={() => pickLook(i)}>
              <img src={lookSrc(LOOKS[i], 0)} {...wh(lookSrc(LOOKS[i], 0))} alt="" loading="lazy" />
              <small>{LOOKS[i].name}</small>
            </button>
          ))}
        </div>
        <div className="bl-look">
          <button
            ref={stage}
            className="lstage"
            onPointerMove={moveLens}
            onPointerLeave={() => stage.current?.removeAttribute("data-zoom")}
            onPointerDown={(e) => (swipe.current = e.clientX)}
            onPointerUp={(e) => {
              if (swipe.current !== null && Math.abs(e.clientX - swipe.current) > 50) stepLook(e.clientX < swipe.current ? 1 : -1);
              swipe.current = null;
            }}
            onClick={() => open(lookShots(L), view)}
            aria-label={`Open ${L.name} full screen`}
          >
            <img key={lookSrc(L, view)} src={lookSrc(L, view)} {...wh(lookSrc(L, view))} alt={view ? `Detail ${view} of ${L.name}` : L.name} />
            <span ref={lens} className="lens" aria-hidden />
          </button>
          <div className="info">
            <p className="eyebrow">
              {L.cat} · {pad(shown.indexOf(look) + 1)} / {pad(shown.length)}
            </p>
            <h3>{L.name}</h3>
            <p className="note">{L.note}</p>
            <div className="thumbs">
              {Array.from({ length: L.n }, (_, k) => (
                <button key={k} aria-pressed={view === k} aria-label={k ? `Detail ${k}` : "The full look"} onClick={() => setView(k)}>
                  <img src={lookSrc(L, k)} {...wh(lookSrc(L, k))} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <div className="arrows">
              <button onClick={() => stepLook(-1)} aria-label="Previous look">
                ←
              </button>
              <button onClick={() => stepLook(1)} aria-label="Next look">
                →
              </button>
              <small>or use the ← → keys</small>
            </div>
          </div>
        </div>
      </section>

      {/* 05 craft */}
      <section id="b-craft" className="bl-sec paper">
        <header className="chap" data-rv>
          <span className="num">05</span>
          <h2>Learning from karigars</h2>
        </header>
        <div className="bl-two">
          <div>
            <p className="big" data-rv>
              Talking with karigars and watching them work made the craft visible: a design becomes a garment through
              skill, material knowledge and careful execution.
            </p>
            <p className="note" data-rv>
              Quick, clear sketches carry the intent to the masterji.
            </p>
            <ol className="bl-flow" data-rv>
              {CRAFT.map((c, i) => (
                <li key={c}>
                  <span>{i + 1}</span>
                  {c}
                </li>
              ))}
            </ol>
            <p className="small" data-rv>
              A learning map from what I observed, not a fixed sequence.
            </p>
          </div>
          <button className="bl-fig" data-rv onClick={() => open([{ src: src("karigar"), alt: "A karigar embroidering a koi", caption: "Karigar work" }], 0)}>
            <img src={src("karigar")} {...wh(src("karigar"))} alt="A karigar embroidering a koi" loading="lazy" />
          </button>
        </div>

        <h3 className="sub" data-rv>
          Thaan, stock and resourceful use
        </h3>
        <div className="bl-three">
          {MATERIAL.map((m, i) => (
            <figure key={m.src} data-rv>
              <button className="bl-fig" onClick={() => open(MATERIAL.map((x) => ({ ...x, caption: x.t })), i)}>
                <img src={m.src} {...wh(m.src)} alt={m.alt} loading="lazy" />
              </button>
              <figcaption>
                <b>{m.t}</b>
                {m.d}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 06 store */}
      <section id="b-store" className="bl-sec">
        <header className="chap" data-rv>
          <span className="num">06</span>
          <h2>Where everything sits, and what it costs</h2>
        </header>
        <p className="note" data-rv>
          Understanding where everything in the store is placed, and how that shapes conversations with clients. Pick a
          wall, then a label, to see it on the shelf.
        </p>
        <div className="bl-walltabs" role="tablist" aria-label="Store walls" data-rv>
          {WALLS.map((w, i) => (
            <button
              key={w.t}
              role="tab"
              aria-selected={wall === i}
              onClick={() => {
                setWall(i);
                setPin(-1);
              }}
            >
              <span>Wall {i + 1}</span>
              {w.t}
            </button>
          ))}
        </div>
        <div className="bl-wall" data-rv>
          <div className="photo">
            <div className="zoom" style={{ transform: wallZoom }}>
              <img key={W.img} src={src(W.img)} {...wh(src(W.img))} alt={`Store wall: ${W.t}`} loading="lazy" />
              {W.items.map((it, j) => (
                <button
                  key={it.n}
                  className="pin"
                  data-on={pin === j || undefined}
                  style={{ left: `${it.x}%`, top: `${it.y}%` }}
                  aria-label={it.n}
                  onClick={() => setPin(pin === j ? -1 : j)}
                >
                  {j + 1}
                </button>
              ))}
            </div>
            {pin >= 0 && (
              <button className="reset" onClick={() => setPin(-1)}>
                Show the whole wall
              </button>
            )}
          </div>
          <ul className="items">
            {W.items.map((it, j) => (
              <li key={it.n}>
                <button aria-pressed={pin === j} onClick={() => setPin(pin === j ? -1 : j)}>
                  <i>{j + 1}</i>
                  <span>
                    <b>{it.n}</b>
                    <small>{it.d}</small>
                  </span>
                  <em>{it.p ? `from ₹${it.p}` : ""}</em>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <h3 className="sub" data-rv>
          Starting prices across the store
        </h3>
        <p className="small" data-rv>
          From my notes on the shelves.
        </p>
        <div className="bl-ladder">
          {PRICES.map(([n, a, b]) => (
            <div className="row" key={n}>
              <span>{n}</span>
              <div className="track">
                <i className="bar" style={{ width: `${(a / PMAX) * 100}%` }} />
                {b && <i className="bar range" style={{ left: `${(a / PMAX) * 100}%`, width: `${((b - a) / PMAX) * 100}%` }} />}
                <em style={{ left: `calc(${((b || a) / PMAX) * 100}% + 8px)` }}>₹{b ? `${a}–${b}` : a}k</em>
              </div>
            </div>
          ))}
        </div>

        <div className="bl-take" data-rv>
          <span className="eyebrow">Month one reflection</span>
          <h3>What I&rsquo;m taking forward</h3>
          <ol>
            {TAKEAWAYS.map((t, i) => (
              <li key={t}>
                <span>{pad(i + 1)}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Part II ---------- */}
      <header id="b-retail" className="bl-part" data-rv>
        <span className="roman">Part II</span>
        <div>
          <h2>Month two: from product to retail</h2>
          <p>
            The focus moved from bespoke design to retail organisation, product presentation and customer-facing
            operations: catalogues, visual merchandising, store communication, stock, billing and styling.
          </p>
        </div>
      </header>

      <section className="bl-sec">
        <header className="chap" data-rv>
          <span className="num">07</span>
          <h2>Building the garment catalogues</h2>
        </header>
        <p className="note" data-rv>
          Garments in store were sorted into categories, giving staff and clients a clearer way to browse. Flip through
          all three right here.
        </p>
        <div className="bl-cattabs" role="tablist" aria-label="Catalogues" data-rv>
          {CATALOGUES.map((c, i) => (
            <button key={c.k} role="tab" aria-selected={cat === i} onClick={() => setCat(i)}>
              {c.t}
            </button>
          ))}
          <a href={`https://flipbook.so/flip/${CATALOGUES[cat].id}`} target="_blank" rel="noreferrer">
            Open full screen ↗
          </a>
        </div>
        <div className="bl-book" ref={book} data-rv>
          <span className="wait">Loading catalogue…</span>
          {bookOn && (
            <iframe
              key={CATALOGUES[cat].id}
              title={`${CATALOGUES[cat].t} catalogue`}
              src={`https://flipbook.so/embed/${CATALOGUES[cat].id}`}
              allow="fullscreen"
              allowFullScreen
              loading="lazy"
            />
          )}
        </div>
        <p className="small" data-rv>
          Swipe sideways or use the arrows to turn pages.
        </p>

        <header className="chap second" data-rv>
          <span className="num">08</span>
          <h2>The floor changes every other week</h2>
        </header>
        <p className="note" data-rv>
          Rearranging the floor to renew which products lead, and to rethink garments, space and customer attention.
          <span className="cycle"> ↻ Refresh cycle: every other week</span>
        </p>
        <div className="bl-floor">
          {FLOOR.map((f, i) => (
            <button key={f.src} className={`bl-fig f${i}`} data-rv onClick={() => open(FLOOR, i)}>
              <img src={f.src} {...wh(f.src)} alt={f.alt} loading="lazy" />
            </button>
          ))}
        </div>

        <div className="bl-story">
          <div data-rv>
            <span className="eyebrow">Store communication</span>
            <h3>Beyond the shop floor</h3>
            <p className="note">
              I made Instagram stories for the store now and then, carrying product presentation onto Blanco&rsquo;s
              social channels.
            </p>
          </div>
          <button className="phone" data-rv onClick={() => open([{ src: src("story"), alt: "An Instagram story made for Blanco", caption: "An Instagram story for the store" }], 0)}>
            <img src={src("story")} {...wh(src("story"))} alt="An Instagram story made for Blanco" loading="lazy" />
          </button>
        </div>
      </section>

      {/* 09 casualwear */}
      <section id="b-casual" className="bl-sec paper">
        <header className="chap" data-rv>
          <span className="num">09</span>
          <h2>I ran the casualwear section</h2>
        </header>
        <p className="big" data-rv>
          Midway through, a large delivery of casualwear arrived. I organised the section and looked after it for the
          rest of the internship.
        </p>
        <div className="bl-casual">
          {CASUAL.map((c, i) => (
            <button key={c.src} className={`bl-fig c${i}`} data-rv onClick={() => open(CASUAL, i)}>
              <img src={c.src} {...wh(c.src)} alt={c.alt} loading="lazy" />
            </button>
          ))}
        </div>
        <dl className="bl-own" data-rv>
          <div>
            <dt>Ownership</dt>
            <dd>Responsibility for a growing product section.</dd>
          </div>
          <div>
            <dt>Recognition</dt>
            <dd>Order, accessibility and clear product identification.</dd>
          </div>
          <div>
            <dt>Practice</dt>
            <dd>Real responsibility inside a working store.</dd>
          </div>
        </dl>

        <h3 className="sub" data-rv>
          From datasheet to shop floor
        </h3>
        <p className="note" data-rv>
          I made datasheets for each style, recording its distinctive details and sizes so any staff member could
          identify a product.
        </p>
        <ol className="bl-chain" data-rv>
          {FLOW.map(([k, d], i) => (
            <li key={k}>
              <span>{pad(i + 1)}</span>
              <b>{k}</b>
              <small>{d}</small>
            </li>
          ))}
        </ol>
        <div className="bl-tags">
          {TAGS.map((t, i) => (
            <button key={t.src} className={`bl-fig t${i} ${t.paper ? "paper" : ""}`} data-rv onClick={() => open(TAGS, i)}>
              <img src={t.src} {...wh(t.src)} alt={t.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </section>

      {/* 10 shoot */}
      <section id="b-shoot" className="bl-sec">
        <header className="chap" data-rv>
          <span className="num">10</span>
          <h2>Billing, then a styling shoot</h2>
        </header>
        <p className="note" data-rv>
          Billing and the register showed me the operational side of the store. At the end of the internship I worked
          with Blanco&rsquo;s social media team and styled looks for a shoot, with guidance.
        </p>
        <div className="bl-cattabs" role="tablist" aria-label="Shoot" data-rv>
          <button role="tab" aria-selected={shoot === "bts"} onClick={() => setShoot("bts")}>
            Behind the scenes
          </button>
          <button role="tab" aria-selected={shoot === "fin"} onClick={() => setShoot("fin")}>
            Final output
          </button>
        </div>
        <div className={`bl-shoot ${shoot}`}>
          {SHOOT[shoot].map((s, i) => (
            <button key={s.src} className="bl-fig" onClick={() => open(SHOOT[shoot], i)}>
              <img src={s.src} {...wh(s.src)} alt={s.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </section>

      {/* 11 papers */}
      <section id="b-papers" className="bl-sec paper">
        <header className="chap" data-rv>
          <span className="num">11</span>
          <h2>On paper</h2>
        </header>
        <div className="bl-papers">
          {PAPERS.map((p, i) => (
            <figure key={p.src} data-rv>
              <button className="bl-fig" onClick={() => open(PAPERS, i)}>
                <img src={p.src} {...wh(p.src)} alt={p.alt} loading="lazy" />
              </button>
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
        <blockquote data-rv>
          <p>&ldquo;She approached new challenges with curiosity, professionalism, and a willingness to learn.&rdquo;</p>
          <cite>Pranav Bhagwat, Blanco Bespoke · letter of recommendation</cite>
        </blockquote>
      </section>

      {/* closing */}
      <section className="bl-sec bl-close">
        <span className="eyebrow" data-rv>
          Final reflection
        </span>
        <h2 data-rv>Design thinking, meeting retail reality</h2>
        <div className="cols">
          <div data-rv>
            <h3>Design in context</h3>
            <p>Customer preferences · clear communication · craft and resourceful use of materials</p>
          </div>
          <div data-rv>
            <h3>Design in operation</h3>
            <p>Stock organisation · reference systems · visual merchandising · retail operations · collaborative styling</p>
          </div>
        </div>
        <NextProject current="blanco" />
      </section>

      <footer className="about-foot cos-foot bl-foot">
        <p>© 2026 Vaishnavi Bhosale. All rights reserved.</p>
      </footer>

      {box && <Lightbox shots={box.set} start={box.i} onClose={() => setBox(null)} />}
    </div>
  );
}
