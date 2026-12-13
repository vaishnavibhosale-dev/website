/* eslint-disable @next/next/no-img-element */
import { forwardRef } from "react";

const dm: React.CSSProperties = {
  fontFamily: "var(--font-dm), sans-serif",
  fontSize: 14,
  letterSpacing: 0.56,
  color: "#000",
  lineHeight: 0.99935,
  position: "absolute",
  transform: "translateY(-50%)",
};
const right = (x: number, y: number, w: number, extra: React.CSSProperties = {}) =>
  ({ ...dm, left: x - w, top: y, width: w, textAlign: "right", ...extra }) as React.CSSProperties;
const left = (x: number, y: number, extra: React.CSSProperties = {}) =>
  ({ ...dm, left: x, top: y, ...extra }) as React.CSSProperties;

/** The hanging "Designer card" from the landing page (Figma group 2:61). */
const IdCard = forwardRef<HTMLDivElement>(function IdCard(_, ref) {
  return (
    <div
      ref={ref}
      className="abs idcard"
      style={{ left: 1239, top: 110, width: 622, height: 1105, transformOrigin: "56.5% -12.67%" }}
      aria-label="Designer card: Vaishnavi, fashion design"
    >
      <img src="/figma/id-card.png" alt="" className="abs" style={{ inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div
        className="cal abs"
        style={{
          left: 191,
          top: 536,
          width: 224,
          height: 77,
          display: "flex",
          alignItems: "center",
          fontSize: 36,
          letterSpacing: 1.44,
          color: "#000",
          textShadow: "0 -1px 4.1px #00000040",
        }}
      >
        DESIGNER CARD
      </div>
      <div className="cal" style={left(191, 643.5, { fontFamily: "var(--font-cal)" })}>FASHION DESIGNER</div>
      <div className="cal" style={right(436, 600.5, 145, { fontFamily: "var(--font-cal)" })}>2026</div>

      <div style={left(191, 810.5)}>NAME</div>
      <div style={left(191, 844.5)}>FOCUS</div>
      <div style={left(191, 878.5)}>NUMBER</div>
      <div style={left(191, 912.5, { fontSize: 10, letterSpacing: 0.4 })}>EMAIL</div>

      <div style={right(426, 810.5, 122)}>VAISHNAVI</div>
      <div style={right(425, 844.5, 122)}>FASHION DESIGN</div>
      <div style={right(426, 878.5, 122)}>+91 8888342999</div>
      <div style={right(426, 912.5, 159, { fontSize: 10, letterSpacing: 0.4 })}>
        VAISHNAVIBHOSALE9826
        <br />
        @GMAIL.COM
      </div>

      <img src="/figma/card-line-28.svg" alt="" className="abs" style={{ left: 180, top: 625, width: 262.002, height: 1 }} />
      {[828, 862, 896].map((y) => (
        <img key={y} src="/figma/card-line-29.svg" alt="" className="abs" style={{ left: 191, top: y - 0.5, width: 235, height: 0.5 }} />
      ))}

      <div className="abs" style={{ left: 253, top: 667, width: 115, height: 113, overflow: "hidden" }}>
        <img
          src="/figma/id-photo.png"
          alt=""
          className="abs"
          style={{ left: "-191.8%", top: "-89.5%", width: "580.61%", height: "379.36%", maxWidth: "none" }}
        />
      </div>
    </div>
  );
});

export default IdCard;
