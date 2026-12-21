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
    id: "casa",
    title: "Casa Reimagined",
    collapsedLabel: "Casa Reimagined",
    lead: "A high fashion collection focusing on the missed details.",
    body: "When Casa Batllo is mentioned, people usually think of the facade and the step well. They often forget Casa Batllo is more than that. The doors, interiors, door handles, the scales, the glass and many more details that are often overlooked.",
    img: "/figma/card-casa.webp",
    imgStyle: { left: 0, top: "-0.02%", width: "100%", height: "105.41%" },
    slice: 249,
    dot: { circle: "/figma/circle-casa.svg", plus: "/figma/plus-casa.svg" },
    href: "/casa",
  },
  {
    id: "cosplay",
    title: "Lady Macbeth",
    collapsedLabel: "Lady Macbeth",
    lead: "This collection is contemporary take on the psyche of Lady Macbeth, where ambition and power drive a noblewoman into emotional ruin.",
    body: "Inspired by Shakespeare’s original text and 11th-century Scotland, the designs visually narrate her transformation, from regal dominance to psychological decay.",
    img: "/figma/card-cosplay.webp",
    imgStyle: { left: "-0.04%", top: 0, width: "99.9%", height: "100%" },
    slice: 262,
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
    slice: 205,
    dot: { circle: "/figma/circle-showtime.svg", plus: "/figma/plus-showtime.svg" },
    href: "/showtime",
  },
  {
    id: "blanco",
    title: "Blanco internship",
    collapsedLabel: "Blanco internship",
    lead: "From the cutting table of a bespoke menswear house to its shop floor: how customer preference becomes design, craft and service.",
    body: "Experience working in bespoke house, retail store and stock management.",
    img: "/figma/card-blanco.webp",
    imgStyle: { inset: 0, width: "100%", height: "100%", objectFit: "cover" },
    slice: 120,
    dot: { circle: "/figma/circle-blanco.svg" },
    href: "/blanco",
  },
  {
    id: "wow",
    title: "Puppet of Tech",
    collapsedLabel: "Puppet of Tech",
    lead: "Wearable art for the World of WearableArt Avant-garde brief.",
    body: "A puppet appears alive and in control, yet every movement is guided by an unseen force. A lantern cage of hand painted bamboo and a halter of white cables, hung on strings.",
    img: "/figma/card-wow.webp",
    imgStyle: { inset: 0, width: "100%", height: "100%", objectFit: "cover" },
    slice: 240,
    dot: { circle: "/figma/circle-wow.svg", plus: "/figma/plus-wow.svg" },
    href: "/wow",
  },
  {
    id: "about",
    title: "About me",
    collapsedLabel: "About me",
    lead: "Some things are hard to forget. I prefer to make things that way.",
    body: "I'm a fashion designer with a curious mind and an eye for the unexpected. Drawn to experimentation, thoughtful details and unconventional ideas, I love creating designs that tell stories, challenge perspectives and serve a purpose.",
    img: "/figma/card-about.webp",
    imgStyle: { left: 0, top: "-12.72%", width: "100%", height: "112.79%" },
    slice: 240,
    dot: { circle: "/figma/circle-about.svg", plus: "/figma/plus-about.svg" },
    href: "/about",
  },
];

/**
 * Six cards on the laptop screen: the five projects, then About me. Casa, her
 * lead project, is open by default; hovering (or focusing) another card opens it
 * and leaving the row returns to Casa. One tap or click opens a project. Wide screens show them side by side, tall
 * screens stack them.
 */
export default function ProjectCards() {
  const [active, setActive] = useState("casa");

  return (
    <div
      className="cards"
      onPointerLeave={(e) => e.pointerType === "mouse" && setActive("casa")}
      data-cards
    >
      {CARDS.map((c) => {
        const open = active === c.id;
        return (
          <a
            key={c.id}
            href={c.href}
            onClick={(e) => {
              // one tap or click opens the project, on touch screens too
              if (c.href === "#") e.preventDefault();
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
