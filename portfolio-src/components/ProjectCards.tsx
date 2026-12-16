"use client";
import { useState } from "react";

type Card = {
  id: string;
  title: string;
  collapsedLabel: string;
  lead: string;
  body: string;
  img: string;
  /** how the photo sits inside the 581 x 689 card, straight from Figma */
  imgStyle: React.CSSProperties;
  /** px of the photo hidden on the left when the card is collapsed (Figma mask offset) */
  slice: number;
  dot: { circle: string; plus?: string };
  /** where the card will link once the project pages exist */
  href: string;
};

const CARDS: Card[] = [
  {
    id: "about",
    title: "About me",
    collapsedLabel: "About me",
    lead: "Some things are hard to forget. I prefer to make things that way.",
    body: "I'm a fashion designer with a curious mind and an eye for the unexpected. Drawn to experimentation, thoughtful details and unconventional ideas, I love creating designs that tell stories, challenge perspectives and serve a purpose.",
    img: "/figma/card-about.webp",
    imgStyle: { left: 0, top: "-12.72%", width: "100%", height: "112.79%" },
    slice: 224,
    dot: { circle: "/figma/circle-about.svg", plus: "/figma/plus-about.svg" },
    href: "/about",
  },
  {
    id: "casa",
    title: "Casa Reimagined",
    collapsedLabel: "Casa Reimagined",
    lead: "A high fashion collection focusing on the missed details.",
    body: "When Casa Batllo is mentioned, people usually think of the facade and the step well. They often forget Casa Batllo is more than that. The doors, interiors, door handles, the scales, the glass and many more details that are often overlooked.",
    img: "/figma/card-casa.webp",
    imgStyle: { left: 0, top: "-0.02%", width: "100%", height: "105.41%" },
    slice: 233,
    dot: { circle: "/figma/circle-casa.svg", plus: "/figma/plus-casa.svg" },
    href: "/research.html",
  },
  {
    id: "cosplay",
    title: "Fashion Cosplay",
    collapsedLabel: "Fashion Cosplay",
    lead: "This collection is contemporary take on the psyche of Lady Macbeth, where ambition and power drive a noblewoman into emotional ruin.",
    body: "Inspired by Shakespeare’s original text and 11th-century Scotland, the designs visually narrate her transformation, from regal dominance to psychological decay.",
    img: "/figma/card-cosplay.webp",
    imgStyle: { left: "-0.04%", top: 0, width: "99.9%", height: "100%" },
    slice: 246,
    dot: { circle: "/figma/circle-cosplay.svg", plus: "/figma/plus-cosplay.svg" },
    href: "/cosplay",
  },
  {
    id: "showtime",
    title: "Showtime Secrets",
    collapsedLabel: "Showtime Secrets",
    lead: "A lingerie collection inspired by the duality of circus performance and private identity, where bold spectacle on stage contrasts with intimate, hidden layers beneath.",
    body: "The collection translates circus visual drama into sensual, wearable lingerie, balancing visibility with secrecy.",
    img: "/figma/card-showtime.webp",
    imgStyle: { left: "-85.57%", top: "-25.24%", width: "308.66%", height: "146.64%" },
    slice: 189,
    dot: { circle: "/figma/circle-showtime.svg", plus: "/figma/plus-showtime.svg" },
    href: "#",
  },
  {
    id: "blanco",
    title: "Blanco Bespoke & Retail Internship",
    collapsedLabel: "Blanco Bespoke & Retail",
    lead: "From the cutting table of a bespoke menswear house to its shop floor: how customer preference becomes design, craft and service.",
    body: "Experience working in bespoke house, retail store and stock management.",
    img: "/figma/card-blanco.webp",
    imgStyle: { inset: 0, width: "100%", height: "100%", objectFit: "cover" },
    slice: 104,
    dot: { circle: "/figma/circle-blanco.svg" },
    href: "/internship.html",
  },
];

/**
 * Five project cards on the laptop screen. About me is open by default; hovering
 * (or focusing) any other card opens it and collapses the rest. Leaving the row
 * returns to About me. On touch screens the first tap opens a card and a tap on
 * the open card follows its link. Wide screens show them side by side, tall
 * screens stack them.
 */
export default function ProjectCards() {
  const [active, setActive] = useState("about");

  return (
    <div
      className="cards"
      onPointerLeave={(e) => e.pointerType === "mouse" && setActive("about")}
      data-cards
    >
      {CARDS.map((c) => {
        const open = active === c.id;
        return (
          <a
            key={c.id}
            href={c.href}
            onClick={(e) => {
              // a closed card opens first (touch has no hover); an open one follows its link
              if (!open) {
                e.preventDefault();
                setActive(c.id);
              } else if (c.href === "#") e.preventDefault();
            }}
            className={`card ${open ? "open" : ""}`}
            style={{ "--slice": c.slice } as React.CSSProperties}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(c.id)}
            onFocus={() => setActive(c.id)}
            aria-label={`${c.title}${c.href === "#" ? " (project page coming soon)" : ""}`}
            data-card
          >
            <div className="card-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt="" style={c.imgStyle} draggable={false} />
            </div>

            <div className="card-collapsed" aria-hidden={open}>
              <span className="card-vertical-label">{c.collapsedLabel}</span>
              <span className="card-dot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.dot.circle} alt="" style={{ inset: 0, width: 34, height: 34 }} />
                {c.dot.plus && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.dot.plus}
                    alt=""
                    style={
                      c.id === "casa"
                        ? { inset: 0, width: 34, height: 34 }
                        : { left: 11.5, top: 11.5, width: 11, height: 11 }
                    }
                  />
                )}
              </span>
            </div>

            <div className="card-expanded" aria-hidden={!open}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="card-caption" src="/figma/card-caption-bg.svg" alt="" />
              <h3 className="card-title">{c.title}</h3>
              <p className="card-body">
                <strong>{c.lead}</strong>
                {c.body}
              </p>
            </div>
          </a>
        );
      })}
    </div>
  );
}
