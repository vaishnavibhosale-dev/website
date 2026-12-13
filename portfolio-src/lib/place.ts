import type { CSSProperties } from "react";

/** A box on a design canvas, in canvas px. Leave a side out to keep it automatic. */
export type Box = { x?: number; y?: number; r?: number; w?: number; h?: number; k?: number };

/**
 * Positions an element on the wide (1795 x 1204) canvas and, separately, on the
 * tall (450 x 920) canvas used on phones and portrait tablets. Goes with the
 * `.place` / `.lplace` classes in globals.css, which read these variables.
 */
export function place(land: Box, port: Box = {}, extra: CSSProperties = {}): CSSProperties {
  const v: Record<string, number> = {};
  for (const [key, val] of Object.entries(land)) if (val !== undefined) v[`--${key}`] = val;
  for (const [key, val] of Object.entries(port)) if (val !== undefined) v[`--p${key}`] = val;
  return { ...(v as CSSProperties), ...extra };
}
