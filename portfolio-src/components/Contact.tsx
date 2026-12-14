"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import EyeButton from "./EyeButton";
import { place } from "@/lib/place";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "vaishnavibhosale9826@gmail.com";
const PHONE_DISPLAY = "+91 8888342999";
const PHONE_TEL = "+918888342999";
// Form backend: FormSubmit (formsubmit.co) emails each message to EMAIL as a
// table. No account; the first message sends an activation link to EMAIL.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;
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
  const [sending, setSending] = useState(false);
  const honey = useRef<HTMLInputElement>(null);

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

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend || sending) return;
    if (honey.current?.value) return setForm(EMPTY); // a bot filled the hidden field
    setSending(true);
    const name = `${form.first.trim()} ${form.last.trim()}`;
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email: form.email.trim(),
          message: form.message.trim(),
          _subject: `Portfolio message from ${name}`,
          _replyto: form.email.trim(),
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (/activat/i.test(String(data.message))) {
        // FormSubmit holds messages until the owner clicks the link it emailed.
        setToast("Almost there: the form is waiting to be activated. Please use my email above for now.");
        return;
      }
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || res.statusText);
      setToast(`Thanks ${form.first.trim()}, your message is on its way!`);
      setForm(EMPTY);
    } catch {
      setToast("That didn’t go through. Try again, or tap my email above.");
    } finally {
      setSending(false);
    }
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
    <section id="contact" ref={root} className="section contact">
      <div className="stage contact-stage">
        {/* Top: the black band */}
        <div className="c-top">
          <h2 className="c-title cal gradient-text lplace reveal" style={place({ x: 153, y: 256.5 })}>
            CONTACT ME
          </h2>

          <div className="c-links">
            <button className="contact-link lplace reveal" style={place({ x: 157, y: 352.5 })} onClick={() => setDialog("email")}>
              {EMAIL}
            </button>
            <button className="contact-link lplace reveal" style={place({ x: 157, y: 396.5 })} onClick={() => setDialog("phone")}>
              {PHONE_DISPLAY}
            </button>
            <p className="contact-link lplace reveal" style={place({ x: 157, y: 440.5 })}>
              Bombay, Delhi, Bangalore, Pune
            </p>
          </div>

          <p className="c-copy lplace reveal" style={place({ r: 93, y: 436 })}>
            From first sketches to final stitches,
            <br />
            let&apos;s connect.
          </p>
        </div>

        {/* Bottom: the cream band */}
        <div className="c-bottom">
          <form className="c-form" onSubmit={submit} noValidate aria-label="Contact form">
            <span className="field-label f-group lplace reveal" style={place({ x: 153, y: 612.5 })}>
              Name (required)
            </span>
            <div className="f-row">
              <div className="f-cell">
                <label className="field-label lplace reveal" htmlFor="first" style={place({ x: 153, y: 663.5 })}>
                  First Name
                </label>
                <input id="first" className="field lplace reveal" style={place({ x: 153, y: 689, w: 352, h: 31 })} value={form.first} onChange={update("first")} autoComplete="given-name" required />
              </div>
              <div className="f-cell">
                <label className="field-label lplace reveal" htmlFor="last" style={place({ x: 612, y: 663.5 })}>
                  Last Name
                </label>
                <input id="last" className="field lplace reveal" style={place({ x: 612, y: 690, w: 352, h: 31 })} value={form.last} onChange={update("last")} autoComplete="family-name" required />
              </div>
            </div>

            <label className="field-label lplace reveal" htmlFor="email" style={place({ x: 153, y: 776.5 })}>
              Email (required)
            </label>
            <input id="email" type="email" inputMode="email" className="field lplace reveal" style={place({ x: 153, y: 807, w: 811, h: 31 })} value={form.email} onChange={update("email")} autoComplete="email" required />
            {form.email.trim() && !emailOk && (
              <span className="field-label field-error lplace" style={place({ x: 153, y: 850 })}>
                Please enter a valid email address
              </span>
            )}

            <label className="field-label lplace reveal" htmlFor="message" style={place({ x: 153, y: 886.5 })}>
              Message (required)
            </label>
            <textarea id="message" className="field lplace reveal" style={place({ x: 153, y: 916, w: 811, h: 104 })} value={form.message} onChange={update("message")} required />

            <div className="c-submit lplace reveal" style={place({ r: 831, y: 1066 })}>
              <input ref={honey} type="text" name="_honey" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden />
              <EyeButton type="submit" disabled={!canSend || sending} aria-busy={sending} title={canSend ? undefined : "Fill in all four fields first"}>
                {sending ? "Sending…" : "Let’s connect :D"}
              </EyeButton>
            </div>
          </form>

          <div className="c-sign">
            <h2 className="c-sign-name cal lplace reveal" style={place({ r: 86, y: 990 })}>
              VAISHNAVI BHOSALE
            </h2>
            <p className="c-sign-role lplace reveal" style={place({ r: 93, y: 1064 })}>
              FASHION DESIGNER
            </p>
            <p className="c-legal lplace" style={place({ r: 69, y: 1140 })}>
              © 2026 Vaishnavi Bhosale. All rights reserved.
            </p>
          </div>
        </div>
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
          <span className="glass-item wide toast-text">
            {toast}
          </span>
        </div>
      )}
    </section>
  );
}
