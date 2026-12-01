import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    const email = "logarakshikaa@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = document.createElement("textarea");
      field.value = email;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };
  return (
    <section className="contact-section" id="contact">
      <ScrollReveal>
        <div className="contact-container">

          {/* HEADER */}
          <div className="contact-header section-header">
            <p className="contact-label section-label">
              08 — CONTACT
            </p>

            <p className="contact-side section-side">
              Good work starts
              <br />
              with a clear conversation.
            </p>
          </div>

          {/* MAIN CONTENT */}
          <div className="contact-content">

            <h2>
              Ready to
              <br />
              <span>contribute.</span>
            </h2>

            <p className="contact-description">
              Open to analyst and technology roles, internships, and considered collaborations.
            </p>

            <div className="contact-email-row scroll-card">
            <a
              href="mailto:logarakshikaa@gmail.com"
              className="contact-email"
            >
              logarakshikaa@gmail.com
            </a>
            <button type="button" className="contact-copy-button" onClick={copyEmail} aria-label="Copy email address">Copy</button>
            </div>
            <span className={`contact-copy-toast${copied ? " is-visible" : ""}`} role="status" aria-live="polite">Email copied</span>

          </div>

          {/* LINKS */}
          <div className="contact-links">

            <a className="scroll-card" style={{ transitionDelay: "80ms" }}
              href="https://www.linkedin.com/in/logarakshikaa/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a className="scroll-card" style={{ transitionDelay: "160ms" }}
              href="https://github.com/logarakshika"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a className="scroll-card" style={{ transitionDelay: "240ms" }}
              href="/resume.pdf"
              download="Logarakshika_A_Resume.pdf"
            >
              Download Resume ↓
            </a>

          </div>

          {/* FOOTER */}
          <div className="contact-footer">
            <span>LOGARAKSHIKA A</span>
            <span>© {new Date().getFullYear()}</span>
          </div>

        </div>
      </ScrollReveal>
    </section>
  );
}
