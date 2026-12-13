"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlassItem from "./GlassItem";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "vaishnavibhosale9826@gmail.com";
const PHONE_DISPLAY = "+91 8888342999";
const PHONE_TEL = "+918888342999";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

type Dialog = null | "email" | "phone";
type Form = { first: string; last: string; email: string; message: string };
const EMPTY: Form = { first: "", last: "", email: "", message: "" };

/** Contact page, which is also the footer. */
export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [form, setForm] = useState<Form>(EMPTY);
  const [toast, setToast] = useState<string | null>(null);

  const filled = Object.values(form).every((v) => v.trim().length > 0);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
  const canSend = filled && emailOk;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal", {
        y: 40,
        opacity: 0,
        filter: "blur(6px)",
        duration: 1,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDialog(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dialog]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const update = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    // No backend yet: this is where the message will be sent.
    setForm(EMPTY);
    setToast(`Thanks ${form.first.trim()}, your message is ready to send.`);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setToast("Email address copied");
    } catch {
      setToast(EMAIL);
    }
    setDialog(null);
  };

  return (
    <section id="contact" ref={root} className="section">
      <div className="stage">
        <h2
          className="cal gradient-text abs reveal"
          style={{ left: 153, top: 285.05, transform: "translateY(-50%)", fontSize: 57.118, letterSpacing: 2.2847 }}
        >
          CONTACT ME
        </h2>

        <button className="contact-link reveal" style={{ left: 157, top: 360 }} onClick={() => setDialog("email")}>
          {EMAIL}
        </button>
        <button className="contact-link reveal" style={{ left: 157, top: 404 }} onClick={() => setDialog("phone")}>
          {PHONE_DISPLAY}
        </button>
        <p className="contact-link reveal" style={{ left: 157, top: 448 }}>
          Bombay, Delhi, Bangalore, Pune
        </p>

        <p className="abs reveal" style={{ ...bigCopy, left: 157, top: 794 }}>
          From first sketches to final stitches,
          <br />
          let&apos;s connect.
        </p>
        <p className="abs reveal" style={{ ...bigCopy, left: 157, top: 1016 }}>
          Some things are hard to forget.
          <br />I prefer to make things that way
        </p>

        <form onSubmit={submit} noValidate aria-label="Contact form">
          <span className="field-label reveal" style={{ left: 857, top: 259 }}>
            Name (required)
          </span>
          <label className="field-label reveal" htmlFor="first" style={{ left: 857, top: 310 }}>
            First Name
          </label>
          <input id="first" className="field reveal" style={{ left: 857, top: 330, width: 352, height: 30 }} value={form.first} onChange={update("first")} autoComplete="given-name" required />
          <label className="field-label reveal" htmlFor="last" style={{ left: 1316, top: 310 }}>
            Last Name
          </label>
          <input id="last" className="field reveal" style={{ left: 1316, top: 331, width: 352, height: 30 }} value={form.last} onChange={update("last")} autoComplete="family-name" required />

          <label className="field-label reveal" htmlFor="email" style={{ left: 857, top: 423 }}>
            Email (required)
          </label>
          <input id="email" type="email" className="field reveal" style={{ left: 857, top: 448, width: 811, height: 31 }} value={form.email} onChange={update("email")} autoComplete="email" required />
          {form.email.trim() && !emailOk && (
            <span className="field-label" style={{ left: 857, top: 496, fontSize: 13, color: "#ccc0a5" }}>
              Please enter a valid email address
            </span>
          )}

          <label className="field-label reveal" htmlFor="message" style={{ left: 857, top: 533 }}>
            Message (required)
          </label>
          <textarea id="message" className="field reveal" style={{ left: 857, top: 556, width: 811, height: 105 }} value={form.message} onChange={update("message")} required />

          <div className="abs reveal" style={{ left: 851, top: 749 }}>
            <div className="glass">
              <GlassItem wide type="submit" disabled={!canSend} title={canSend ? undefined : "Fill in all four fields first"}>
                Let’s connect :D
              </GlassItem>
            </div>
          </div>
        </form>

        <h2
          className="cal gradient-text abs reveal"
          style={{ right: 1795 - 1644.64, top: 975.5, transform: "translateY(-50%)", fontSize: 59.881, letterSpacing: 2.3952, whiteSpace: "nowrap" }}
        >
          VAISHNAVI BHOSALE
        </h2>
        <p
          className="abs reveal"
          style={{ right: 1795 - 1637, top: 1031, transform: "translateY(-50%)", fontWeight: 900, fontSize: 20, letterSpacing: 0.8 }}
        >
          FASHION DESIGNER
        </p>

        <p className="abs" style={{ left: 0, right: 0, top: 1150, transform: "translateY(-50%)", textAlign: "center", fontSize: 15, letterSpacing: 0.6, color: "var(--cream)" }}>
          © 2026 Vaishnavi Bhosale. All rights reserved.
        </p>
      </div>

      {dialog && (
        <div className="popover-backdrop" onClick={() => setDialog(null)}>
          <div className="dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            {dialog === "email" ? (
              <>
                <h3>Write to Vaishnavi</h3>
                <p>{EMAIL}</p>
                <div className="dialog-actions">
                  <a className="glass-item" href={GMAIL_COMPOSE} target="_blank" rel="noopener noreferrer" onClick={() => setDialog(null)}>
                    Open in Gmail
                  </a>
                  <a className="glass-item" href={`mailto:${EMAIL}`} onClick={() => setDialog(null)}>
                    Use my mail app
                  </a>
                  <button className="glass-item" onClick={copyEmail}>
                    Copy address
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3>Call {PHONE_DISPLAY}?</h3>
                <p>This will open the number in your phone or calling app.</p>
                <div className="dialog-actions">
                  <a className="glass-item" href={`tel:${PHONE_TEL}`} onClick={() => setDialog(null)}>
                    Yes, open it
                  </a>
                  <button className="glass-item" onClick={() => setDialog(null)}>
                    Cancel
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="toast glass" role="status">
          <span className="glass-item wide" style={{ width: "auto", padding: "0 28px", fontSize: 17, cursor: "default" }}>
            {toast}
          </span>
        </div>
      )}
    </section>
  );
}

const bigCopy: React.CSSProperties = {
  fontSize: 20,
  letterSpacing: 0.8,
  lineHeight: 0.99935,
  transform: "translateY(-50%)",
  color: "#fff",
};
