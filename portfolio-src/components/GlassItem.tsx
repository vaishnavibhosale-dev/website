"use client";
import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { wide?: boolean };

/** Figma "Glass navigation / Item": Default and Hover states (hover adds a pop). */
export default function GlassItem({ wide, className = "", children, ...rest }: Props) {
  return (
    <button className={`glass-item ${wide ? "wide" : ""} ${className}`} {...rest}>
      {children}
    </button>
  );
}

/** A single glass pill, like "Scroll for more ;)". */
export function GlassPill(props: Props) {
  return (
    <div className="glass">
      <GlassItem wide {...props} />
    </div>
  );
}
