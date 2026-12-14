import type { CSSProperties } from "react";

/** A box on a design canvas, in canvas px. Leave a side out to keep it automatic. */
export type Box = { x?: number; y?: number; r?: number; w?: number; h?: number; k?: number };

/**
 * Positions an element on the wide (1795 x 1204) canvas and, separately, on the
 * tall (450 x 920) canvas used on phones and portrait tablets. Goes with the
 * `.place` / `.lplace` classes in globals.css, which read these variables.
 */
const KEYS = ["x", "y", "r", "w", "h", "k"] as const;

export function place(land: Box, port: Box = {}, extra: CSSProperties = {}): CSSProperties {
  // Custom properties inherit, so every key is set: a side that isn't given is
  // reset to "initial" (which leaves it automatic) instead of taking the parent's.
  const v: Record<string, number | string> = {};
  for (const key of KEYS) {
    v[`--${key}`] = land[key] ?? "initial";
    v[`--p${key}`] = port[key] ?? "initial";
  }
  return { ...(v as CSSProperties), ...extra };
}
