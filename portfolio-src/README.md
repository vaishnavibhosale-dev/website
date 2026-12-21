# Vaishnavi Bhosale portfolio

An animated one-page portfolio built from the Figma file "Portfolio Website" (page 1: landing page, laptop transition, contact).

## Where this lives

This folder is the source for the home page of vaishnavibhosale.com. GitHub Pages serves the repo root, so the built
site (`index.html`, `_next/`, `figma/`) is committed there next to the project pages (`research.html`, etc.).
After a change, run `./deploy.sh` here, then commit and push.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Stack

- Next.js (App Router) + TypeScript
- GSAP + ScrollTrigger: the load animations, the pinned scroll transition and the reveals
- GSAP CustomEase: the card-drop curves copied from the Figma motion data
- Lenis: smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
- next/font: Cal Sans, DM Sans and Inter

## How the page is laid out

There are two design canvases. Wide screens (laptops, desktops, landscape tablets and phones) use the Figma
frames, 1795 × 1204. Tall screens (phones and portrait tablets, anything narrower than 11:10) use a 450 × 920
canvas laid out for them: the name on two lines, the cards stacked in a slim tablet frame. Each section draws a
`.stage` in canvas units and scales it with the CSS variable `--s` (see `components/StageScale.tsx`).
`lib/place.ts` gives an element its position on both canvases.

The contact page uses the Figma layout on wide screens and a normal single column on tall screens and short
landscape phones, so the form stays easy to fill in.

| File | What it does |
| --- | --- |
| `components/Experience.tsx` | Landing page and laptop page as one pinned scene. On load: the name enters letter by letter from the centre and the designer card drops on its lanyard. On scroll: the name lifts away, the card is pulled up, the camera pushes into her laptop, which swings round to face you; its screen lights up and the cards arrive. Leaving it, the laptop sinks back as the contact page comes up. |
| `components/IdCard.tsx` | The hanging designer card |
| `components/ProjectCards.tsx` | The five cards. About me is open by default; hover any card to open it (on touch, the first tap opens it and the second follows its link). Add each project's link in its `href`. |
| `components/Nav.tsx`, `GlassItem.tsx` | The sticky glass nav (Home, Work, About, Contact) with the hover pop from the Figma hover state |
| `components/Contact.tsx` | Contact page and footer: Gmail / mail app / copy for the email, a confirm before calling the phone number, and the form |
| `components/SmoothScroll.tsx` | Lenis setup and `scrollToTarget()` |

## The contact form

"Let's connect" stays disabled until first name, last name, a valid email and a message are all filled in.
There's no backend yet: `submit()` in `components/Contact.tsx` is where the send call goes.

## Still to do

- Links for Home / Work / About / Connect pages and for each project card
- A backend for the form
- A mobile layout (right now the desktop layout scales down)

## /wow: Puppet of Tech

`components/PuppetOfTech.tsx` is the page; `components/PuppetCage.tsx` is the three.js scene behind it: a model of the
bamboo lantern skirt measured off the photograph, the cut-out photo planes, and the puppet strings tied to the visitor's
cursor. Each chapter in `CHAPTERS` carries a key (which face of the cage turns forward, where it hangs, the ground
colour); the page blends the keys across section edges every frame and writes them into the scene's `Rig`. Images come
from the jury review deck in `public/wow-media`; `lib/wow-dims.json` holds their sizes.
