# Vaishnavi Bhosale portfolio

An animated one-page portfolio built from the Figma file "Portfolio Website" (page 1: landing page, laptop transition, contact).

## Where this lives

This folder is the source for the home page of vaishnavibhosale.com. GitHub Pages serves the repo root, so the built
site (`index.html`, `_next/`, `figma/`, `video/`) is committed there next to the project pages (`research.html`, etc.).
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

The Figma frames are 1795 × 1204. Every section draws a `.stage` in those exact units and scales it with the
CSS variable `--s` (see `components/StageScale.tsx`), so positions match the design at any window size.

| File | What it does |
| --- | --- |
| `components/Experience.tsx` | Landing page and laptop page as one pinned scene. On load: the name enters letter by letter from the centre and the designer card drops on its lanyard. On scroll: the laptop transition, then the cards. |
| `components/IdCard.tsx` | The hanging designer card |
| `components/ProjectCards.tsx` | The five cards. About me is open by default; hover any card to open it. Add each project's link in its `href`. |
| `components/Nav.tsx`, `GlassItem.tsx` | The sticky glass nav (Home, Work, About, Contact) with the hover pop from the Figma hover state |
| `components/Contact.tsx` | Contact page and footer: Gmail / mail app / copy for the email, a confirm before calling the phone number, and the form |
| `components/SmoothScroll.tsx` | Lenis setup and `scrollToTarget()` |

## The laptop transition video

Put the Higgsfield clip at `public/video/laptop-transition.mp4`. If it's there, the scroll scrubs through it; if not,
the page falls back to a GSAP-only version (zoom into her laptop, then the laptop swings round to face you).

For smooth scrubbing, encode it with a keyframe on every frame:

```bash
ffmpeg -i clip.mp4 -an -c:v libx264 -preset slow -crf 20 -g 1 -pix_fmt yuv420p -movflags +faststart public/video/laptop-transition.mp4
```

The clip's first and last frames come from the site itself: open `/?frame=start` and `/?frame=end` at 1920 × 1080
and screenshot them. Use those as the start and end images when generating the clip.

## The contact form

"Let's connect" stays disabled until first name, last name, a valid email and a message are all filled in.
There's no backend yet: `submit()` in `components/Contact.tsx` is where the send call goes.

## Still to do

- Links for Home / Work / About / Connect pages and for each project card
- A backend for the form
- A mobile layout (right now the desktop layout scales down)
