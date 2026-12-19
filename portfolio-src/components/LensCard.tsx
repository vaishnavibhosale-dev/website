"use client";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

/*
 * A card of liquid glass: what sits behind it bends at its rounded rim, the way
 * a drop of water bends the light, and is frosted in the middle so the text
 * reads. The bend is an SVG displacement map drawn for the card's own size.
 * Chromium browsers can use an SVG filter as a backdrop filter; Safari and
 * Firefox can't, so there the card falls back to plain frosted glass.
 */

/** Red and green say how far to shift the backdrop sideways and up/down: grey (128) is no shift. */
function lensMap(w: number, h: number, radius: number, rim: number) {
  const s = 0.5;
  const W = Math.max(2, Math.round(w * s));
  const H = Math.max(2, Math.round(h * s));
  const R = Math.min(radius * s, W / 2, H / 2);
  const E = rim * s;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  if (!ctx) return { map: "", frost: "" };
  const img = ctx.createImageData(W, H);
  const d = img.data;
  const frost = ctx.createImageData(W, H);
  const f = frost.data;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const qx = Math.max(R, Math.min(W - R, px));
      const qy = Math.max(R, Math.min(H - R, py));
      const dx = px - qx;
      const dy = py - qy;
      const dc = Math.hypot(dx, dy);
      let dist: number;
      let nx = 0;
      let ny = 0;
      if (dc > 0) {
        dist = R - dc;
        nx = dx / dc;
        ny = dy / dc;
      } else {
        const l = px, r = W - px, t = py, b = H - py;
        dist = Math.min(l, r, t, b);
        if (dist === l) nx = -1;
        else if (dist === r) nx = 1;
        else if (dist === t) ny = -1;
        else ny = 1;
      }
      const k = dist < E ? Math.pow(1 - Math.max(0, dist) / E, 2) : 0;
      const i = (y * W + x) * 4;
      d[i] = 128 + nx * k * 127;
      d[i + 1] = 128 + ny * k * 127;
      d[i + 2] = 128;
      d[i + 3] = 255;
      f[i] = f[i + 1] = f[i + 2] = 255;
      f[i + 3] = Math.round(255 * Math.min(1, Math.max(0, dist) / E));
    }
  }
  ctx.putImageData(img, 0, 0);
  const map = c.toDataURL();
  ctx.clearRect(0, 0, W, H);
  ctx.putImageData(frost, 0, 0);
  return { map, frost: c.toDataURL() };
}

const canBend = () =>
  typeof navigator !== "undefined" && /Chrome|Chromium|Edg\//.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);

type Props = { className?: string; style?: CSSProperties; radius?: number; children: ReactNode } & Record<`data-${string}`, string | undefined>;

export default function LensCard({ className = "", style, radius = 24, children, ...data }: Props) {
  const id = "lens" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const [lens, setLens] = useState<{ w: number; h: number; map: string; frost: string } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canBend()) return;
    const ro = new ResizeObserver(() => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      setLens((old) => (old && old.w === w && old.h === h ? old : { w, h, ...lensMap(w, h, radius, Math.min(32, h / 3)) }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [radius]);

  return (
    <div
      ref={ref}
      className={`liquid ${className}`}
      data-bend={lens ? "" : undefined}
      style={{ ...style, ...(lens ? ({ "--lens": `url(#${id})` } as CSSProperties) : null) }}
      {...data}
    >
      {lens && (
        <svg className="liquid-svg" width="0" height="0" aria-hidden focusable="false">
          <filter
            id={id}
            x="0"
            y="0"
            width={lens.w}
            height={lens.h}
            filterUnits="userSpaceOnUse"
            primitiveUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage href={lens.map} x="0" y="0" width={lens.w} height={lens.h} preserveAspectRatio="none" result="map" />
            <feImage href={lens.frost} x="0" y="0" width={lens.w} height={lens.h} preserveAspectRatio="none" result="frost" />
            {/* the rim stays sharp and bent; the middle is frosted so the text reads */}
            <feDisplacementMap in="SourceGraphic" in2="map" scale="80" xChannelSelector="R" yChannelSelector="G" result="bent" />
            <feGaussianBlur in="bent" stdDeviation="9" result="soft" />
            <feComposite in="soft" in2="frost" operator="in" result="mid" />
            <feMerge>
              <feMergeNode in="bent" />
              <feMergeNode in="mid" />
            </feMerge>
          </filter>
        </svg>
      )}
      {children}
    </div>
  );
}
