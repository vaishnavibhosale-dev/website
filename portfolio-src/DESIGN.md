---
name: Vaishnavi Bhosale, Fashion Designer
description: One black, liquid-glass site frame; inside it, every project page is built from its own garment's world.
colors:
  ground-black: "#000000"
  cream: "#fbf5e5"
  cream-glass-text: "#fbf5e5f0"
  cream-solid: "#f9f3e5"
  cream-gradient-end: "#ccc0a5"
  cream-muted: "#fbf5e5b3"
  glass-fill: "#39332c8a"
  glass-border: "#fffcf436"
  casa-umber: "#47220f"
  casa-amber: "#7a4a22"
  casa-stone: "#e6dccb"
  casa-cobalt-light: "#2c5590"
  casa-cobalt: "#1d355f"
  casa-sand: "#efe5d4"
  casa-sage: "#7f8d78"
  casa-studio: "#5a381c"
  casa-hem: "#182b52"
  casa-ink: "#2a1a10"
  casa-ink-soft: "#2a1a10b8"
  casa-cream-soft: "#fbf5e5c7"
  casa-terracotta: "#c27a4e"
typography:
  display:
    fontFamily: "Cal Sans, sans-serif"
    fontWeight: 400
    lineHeight: 0.99935
  casa-hero:
    fontFamily: "Cal Sans, sans-serif"
    fontSize: "clamp(52px, 8.6vw, 156px)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "-0.01em"
  casa-headline:
    fontFamily: "Cal Sans, sans-serif"
    fontSize: "clamp(36px, 4.6vw, 80px)"
    fontWeight: 400
    lineHeight: 1
  casa-closing:
    fontFamily: "Cal Sans, sans-serif"
    fontSize: "clamp(30px, 3.6vw, 60px)"
    fontWeight: 400
    lineHeight: 1.1
  casa-title:
    fontFamily: "Cal Sans, sans-serif"
    fontSize: "clamp(28px, 2.8vw, 48px)"
    fontWeight: 400
    lineHeight: 1.05
  casa-statement:
    fontFamily: "Cal Sans, sans-serif"
    fontSize: "clamp(24px, 2.3vw, 38px)"
    fontWeight: 400
    lineHeight: 1.2
  casa-lede:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "clamp(19px, 1.6vw, 26px)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.25vw, 20px)"
    fontWeight: 400
    lineHeight: 1.6
  casa-label:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
  glass-label:
    fontFamily: "Inter, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "26px"
  index-label:
    fontFamily: "Inter, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.06em"
  footer:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "clamp(12px, 0.8vw, 14px)"
    fontWeight: 400
    letterSpacing: "0.04em"
rounded:
  glass: "35px"
  glass-item: "27px"
  tag: "20px"
  label: "14px"
  plate: "12px"
  shot: "10px"
  swatch: "8px"
spacing:
  glass-gap: "4px"
  glass-pad: "8px"
  edge: "clamp(16px, 2.2vw, 36px)"
  casa-gutter: "clamp(20px, 5.6vw, 112px)"
  casa-scallop: "clamp(18px, 2.2vw, 32px)"
  casa-section-y: "clamp(80px, 10vw, 144px)"
  casa-column-gap: "clamp(40px, 6vw, 112px)"
components:
  glass-bar:
    backgroundColor: "{colors.glass-fill}"
    rounded: "{rounded.glass}"
    padding: "8px"
  glass-item:
    backgroundColor: "#fffcf40a"
    textColor: "{colors.cream-glass-text}"
    typography: "{typography.glass-label}"
    rounded: "{rounded.glass-item}"
    height: "54px"
    width: "112px"
  glass-item-hover:
    backgroundColor: "#fffcf433"
    textColor: "{colors.cream}"
  glass-item-wide:
    width: "306px"
  glass-item-disabled:
    backgroundColor: "#fffcf40a"
  casa-plate:
    rounded: "{rounded.plate}"
  casa-tag:
    backgroundColor: "{colors.casa-cobalt}"
    textColor: "{colors.cream}"
    rounded: "{rounded.tag}"
    padding: "8px 16px"
  casa-marker-label:
    backgroundColor: "{colors.casa-ink}"
    textColor: "{colors.cream}"
    typography: "{typography.casa-label}"
    rounded: "{rounded.label}"
    padding: "4px 12px"
---

# Design System: Vaishnavi Bhosale, Fashion Designer

## Overview

**Creative North Star: "One Frame, Many Garments"**

The site is a black room with a glass rail. The frame (black ground, cream type, Cal Sans display, liquid-glass nav and pills) is identical on every page and stays quiet so the work can lead. Inside that frame each project page builds its own world from its own garment: Lady Macbeth's oxblood prompt book (`/cosplay`), Showtime Secrets' wine-and-programme-paper playbill (`/showtime`), Blanco's koi indigo on shirt-cream paper (`/blanco`), and Casa Reimagined, where the page is the garment (`/casa`). Page worlds are scoped under their own root class (`.cos`, `.sh`, `.bl`, `.cr`) and never leak tokens into the frame or into each other.

Casa Reimagined is the most fully realised page world and is recorded here in depth. Scrolling walks House of Masks and Bones from its scalloped umber bustier to its cobalt hem: every chapter is a full-width field in the colour of one tier, and each field hangs into the next on a row of scallops. It rejects the category default of a black gallery with white captions; only the glass chrome stays black-and-cream.

**Key Characteristics:**
- Black ground and cream type for the shared frame; glass only for chrome.
- Cal Sans for every heading, DM Sans for reading text, Inter only inside the glass.
- Each project page is a scoped world drawn from its subject, never a shared template.
- On /casa: one colour field per garment tier, joined by scalloped edges.
- Soft, lifted plates; no hard edges, no offset shadows.

## Colors

The frame is black and warm cream; the Casa world is the dress itself, earth browns and limestone into cobalt.

### Site frame
- **Ground Black** (#000000): page ground, `theme-color`, and the ground of every page world that does not set its own field.
- **Bone Cream** (#fbf5e5): text on black and on dark fields; the hover colour of glass labels. The glass label rests at 94% (#fbf5e5f0).
- **Cream Solid** (#f9f3e5) to **Parchment Shade** (#ccc0a5): the top-to-bottom stops of the cream gradient headline text used on the home page, specified in the owner's Figma file.
- **Muted Cream** (#fbf5e5b3): footer copyright line.
- **Smoked Glass** (#39332c8a) with **Glass Rim** (#fffcf436): fill and 1px border of the liquid-glass bar.

### Casa Reimagined fields (scoped to `.cr`)
- **Bustier Umber** (#47220f): the page ground and the concept-note field; the first tier.
- **Studio Amber** (#7a4a22): the hero's ground while the slow-shutter video loads.
- **Limestone Board** (#e6dccb): mood and silhouette field, the paper of her boards.
- **Material Cobalt** (#2c5590 to #1d355f): the materials field, a vertical gradient that settles at #1d355f by 70%. Also fills the silhouette tags.
- **Line-up Sand** (#efe5d4): the line-up field.
- **Sage Panel** (#7f8d78): pattern-to-garment field, the sage of the skirt panels.
- **Studio Brown** (#5a381c): the garment and shoot field.
- **Cobalt Hem** (#182b52): the closing field, the bottom of the dress.
- **Workroom Ink** (#2a1a10): text on light fields (stone, sand, sage), marker and chosen-look labels. Secondary text on stone and sand is #2a1a10b8.
- **Soft Cream** (#fbf5e5c7): secondary text on dark fields (umber, cobalt, studio, hem).
- **Terracotta** (#c27a4e): text selection only.

### Named Rules
**The Field Pairs Rule.** Dark fields (umber, cobalt, studio, hem) carry cream text; light fields (stone, sand, sage) carry Workroom Ink. A field never mixes the two for running text.

**The Tier Order Rule.** On /casa the fields run in the garment's own order, umber at the top to cobalt hem at the bottom; a new chapter takes the colour of the tier it describes, never an arbitrary accent.

**The Scoped World Rule.** Project palettes live on the page's root class (`--cr-*`, `--cos`'s `--ox`, `.sh`'s `--wine`, `.bl`'s `--koi`); only the frame tokens on `:root` are shared.

## Typography

**Display Font:** Cal Sans (weight 400 only), a rounded geometric display that carries every heading on the site and in Casa.
**Body Font:** DM Sans (400 to 900 loaded), for all reading text, labels and the footer.
**Chrome Font:** Inter 500, used only for glass-pill labels and the chapter index.

Page worlds may add one display or text face of their own subject (Cormorant on /cosplay, Limelight and Cormorant on /showtime); Casa adds none.

### Hierarchy
- **Hero** (Cal Sans 400, clamp(52px, 8.6vw, 156px), line-height 0.94, -0.01em, balanced): the Casa title over the film, lower left.
- **Headline** (Cal Sans 400, clamp(36px, 4.6vw, 80px), line-height 1, balanced): one per chapter.
- **Closing line** (Cal Sans 400, clamp(30px, 3.6vw, 60px), line-height 1.1): the single centred line in the hem field.
- **Title** (Cal Sans 400, clamp(28px, 2.8vw, 48px), line-height 1.05): garment tier names; 22px on tall screens.
- **Statement** (Cal Sans 400, clamp(24px, 2.3vw, 38px), line-height 1.2): the concept note's quoted idea.
- **Lede** (DM Sans 400, clamp(19px, 1.6vw, 26px), line-height 1.4, max 26em): the hero's one line.
- **Body** (DM Sans 400, clamp(17px, 1.25vw, 20px), line-height 1.6, max 36em; tier notes max 28em): all chapter copy, in the field's secondary text colour.
- **Label** (DM Sans 500, 14 to 16px): tags, marker labels, swatch names.
- **Glass label** (Inter 500, 20px / 26px): nav items and pills.
- **Index label** (Inter, 12px, 0.06em): chapter index names, revealed on hover.
- **Footer** (DM Sans, clamp(12px, 0.8vw, 14px), 0.04em).

### Named Rules
**The Three Faces Rule.** Cal Sans speaks, DM Sans explains, Inter lives only inside glass. Headings are never set in DM Sans, and Inter never appears outside chrome.

## Layout

Two layout modes share the site. The home page renders on fixed design canvases (1795 x 1204 on wide screens, 450 x 920 when the screen is at most 11:10) scaled by `--s`. About and project pages are fluid: full-width sections with clamp-based gutters and type.

Casa sections pad `calc(scallop + clamp(72px, 10vw, 144px))` on top and clamp(80px, 10vw, 144px) below, with side gutters of clamp(20px, 5.6vw, 112px). Content caps at 1500px (two-column chapters) or 1600px (wide boards), centred. Two-column chapters split 5:6 or 6:5 with a clamp(40px, 6vw, 112px) gap and collapse to one column at max-width 900px or max-aspect-ratio 11/10. The garment chapter pins a full-length photograph beside a scrolling tier list (48% / rest on tall screens). The shoot is an uneven 12-column contact sheet sized in container units (rows 48cqw, 52cqw, 44cqw), becoming two columns on tall screens with the film and the last shot spanning full width.

Breakpoints: `max-aspect-ratio: 11/10` (tall canvas, portrait layouts) and `max-width: 900px` (Casa and index collapse). Corner chrome sits at `--edge`, clamp(16px, 2.2vw, 36px), from the viewport, plus the safe-area inset.

## Elevation & Depth

The frame is lifted glass over black; Casa is flat colour fields with softly lifted plates. Depth is ambient, never structural.

**Shadow Vocabulary**
- **Glass lift** (`filter: drop-shadow(0 8px 11px #0000008c)` plus `inset 0 1px 2px #fffcf42e`): the glass bar.
- **Glass item hover** (`0 5px 4.5px #00000094, inset 0 -2px 3px #00000033, inset 0 1px 2px #fffcf46b`): a glass item lifted 2px and scaled 1.08.
- **Board lift** (`0 24px 60px #0000004d`; `#0000002e` on sage): wide boards resting on a field.
- **Plate hover** (`0 18px 40px #00000040` with translateY(-4px)): any clickable Casa plate or shot.
- **Marker** (`0 2px 10px #0000008c`): the tier marker ring on the garment photograph.

Glass blur: the bar uses `backdrop-filter: blur(14px) saturate(1.4)`; the Casa film button uses blur(10px).

### Named Rules
**The Glass Is Chrome Rule.** Backdrop blur and glass fills belong to navigation, pills and the film control. Content plates are never glass.

## Shapes

Everything is rounded and soft. Glass is fully pill-shaped (bar 35px, items 27px). Casa plates and boards round at 12px, shoot frames at 10px, palette chips at 8px, tags at 20px, small labels at 14px, swatches and the tier marker are circles. The chosen look in the line-up is ringed with a 1.5px ink arch (999px top corners, 12px bottom).

### Named Rules
**The Scallop Rule.** On /casa the scalloped edge is the one signature: a row of half-circles of radius clamp(18px, 2.2vw, 32px), drawn by a radial-gradient mask in the colour of the field above, hanging into the field below. Consecutive edges alternate phase (`.flip`). It appears only between Casa fields and at the foot of the hero, and nowhere else on the site.

## Components

### Glass navigation bar
The site's one piece of chrome: a fixed, centred pill holding Home, Work, About, Contact. Smoked glass fill, 1px rim, 8px padding, 4px gap, 35px radius, scaled with `--ns`. Items are 112 x 54px, 27px radius, Inter 500 20px cream at 94%.
- **Hover / focus-visible:** fill #fffcf433, rim #fffcf43b, full cream text with a 1px text shadow, lift shadow, translateY(-2px) scale(1.08) on the pop curve.
- **Active (press):** scale(0.96). **Disabled:** 45% opacity, no lift.

### Glass pill
A single wide glass item (306px) in its own bar: "Scroll for more ;)" fixed bottom-left at `--edge`, scaled by `--ps` (never below 55%), fading out with a 16px drop once the page ends; and "Back to all work" centred at the end of every project page (auto width, 26px side padding).

### Chapter index
Fixed right-edge column of 7px ring dots with `mix-blend-mode: difference`, so it reads on any field. The current chapter's dot fills and scales 1.35; the Inter label slides in on hover or focus. Hidden on tall screens and below 900px. Shared by every project page.

### Casa field section
Full-width section in one tier colour, joined to the next by the scalloped edge, text colour set by the Field Pairs Rule.

### Casa plate
A board or photograph as a button opening the lightbox: 12px radius, clipped, aspect ratio reserved before the image loads. Hover lifts 4px with the plate-hover shadow on the out curve (0.5s). The silhouette board sits on a white mat with clamp(12px, 1.6vw, 24px) padding.

### Tags and labels
Silhouette tags: cobalt pills, cream DM Sans 16px, 8px 16px padding. Marker and chosen-look labels: ink pills (marker label #2e1b10d9), cream DM Sans 500 14 to 15px.

### Palette strip and swatches
Eight 8px-radius chips of her palette, copying the hex on click with an ink tooltip; fabric swatches are 20px circles with a 1px inner hairline and their names in DM Sans 15px.

### Tier explorer
The garment photograph (12px radius, 2:3, capped to the viewport) with a 28px cream-ringed marker that glides (0.6s, out curve) to the tier being read; tier entries separated by a 1px cream hairline at 20%, inactive names at half opacity.

### Footer
64px black strip (plus safe area), 1px top hairline at 10% cream, centred copyright in Muted Cream. On /casa it drops the hairline and follows the hem field.

## Do's and Don'ts

### Do:
- **Do** keep the frame identical on every page: black ground, glass nav, "Scroll for more ;)" bottom-left, "Back to all work" at the end, the same footer.
- **Do** build each project page's palette and texture from its own garment and boards, scoped under the page's root class.
- **Do** set headings in Cal Sans 400 and reading text in DM Sans; keep Inter inside glass.
- **Do** on /casa give each chapter the colour of the next garment tier and join fields with the scalloped edge (radius clamp(18px, 2.2vw, 32px)).
- **Do** pair cream text with dark fields and Workroom Ink (#2a1a10) with light fields.
- **Do** honour `prefers-reduced-motion`: pause the film, skip entrance and map animations, drop plate and marker transitions.

### Don't:
- **Don't** use glass, blur or the black ground for content plates; glass is chrome only.
- **Don't** turn a page into a black gallery with white captions; that is the category default each page world refuses.
- **Don't** reuse one page world's tokens or signature on another page (no scallops outside /casa, no playbill type outside /showtime).
- **Don't** use hard offset shadows, sharp corners, or eyebrow labels above headings.
- **Don't** put reduced-alpha text on the sage field; on #7f8d78 only full Workroom Ink reaches body contrast.

## Page world: Puppet of Tech (`/wow`, scoped to `.pt`)

**North star: "You are holding the strings."** A three.js model of her bamboo lantern skirt hangs on cable-white puppet strings tied to the visitor's cursor, and turns one of its eight faces to the visitor per chapter. The garment photo and the bare cage cross-fade like an x-ray: photo at the start and the end, structure in between.

- **Grounds (her own palette, whole-page fields that blend at section edges):** ink `#111727` (hero, concept, the top, finale), navy `#313e59` (brief, boards), slate `#485267` (mood), pattern paper `#ecede8` (sketches, structure, graphite `#141a2a` text), oxblood `#8b0027` from her "biggest issue" slide (the joints chapter only).
- **Material:** hand painted bamboo `#8fa1b6`, cable white `#f3f1ea`, organza `#bcd0de` (also the accent for emphasis on dark grounds), black heat-shrink sleeves `#0c0d10`. Strings turn graphite on the paper grounds.
- **Type:** Cal Sans speaks (title 12.4vw split "Puppet" / "of Tech"), DM Sans explains, Mrs Saint Delafield writes her handwritten annotations and captions, as on her boards. Inter stays inside the glass.
- **Motion grammar:** things hang. Panels are lowered in on an elastic string; sketches sway on a rail; the white cables of the top can be plucked; the joints glow oxblood while "nothing worked" and take black sleeves one by one as the fix is read; at the end the visitor can cut the strings, and the puppet is re-strung. Reduced motion keeps every state without the swing.
- **Rule:** the cage and photo are one object. Never show both at full strength at once, and never turn the flat photo edge-on: it leans at most about 30 degrees and hands over front to back while the cage carries the turn.
