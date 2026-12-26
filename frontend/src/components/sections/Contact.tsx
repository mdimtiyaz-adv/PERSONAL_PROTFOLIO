"use client";

import { useState } from "react";
import Image from "next/image";

const email = "engimtiyaz121@gmail.com";
const githubUrl = "https://github.com/mdimtiyaz-adv";
const linkedinUrl = "https://linkedin.com/in/md-imtiyaz-ansari/";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    let didCopy = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      const textArea = document.createElement("textarea");
      textArea.value = email;
      textArea.setAttribute("readonly", "");
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();

      try {
        didCopy = document.execCommand("copy");
      } finally {
        textArea.remove();
      }
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-landscape" aria-hidden="true">
        <Image src="/valley-day.png" alt="" fill sizes="100vw" />
      </div>

      <div className="contact-inner">
        <div className="contact-heading">
          <h2>
            <span>building something?</span>
            <strong>say hi.</strong>
          </h2>
        </div>

        <div className="contact-card">
          <p>
            Have a project, an idea, or an opportunity in mind? Drop me an
            email. I&apos;d love to hear what you&apos;re building.
          </p>

          <div className="contact-actions">
            <a
              className="button contact-button contact-button-primary"
              href="/book"
            >
              Send a message <span aria-hidden="true">↗</span>
            </a>
            <button
              className="button contact-button contact-button-secondary"
              type="button"
              onClick={copyEmail}
            >
              {copied ? "copied" : "copy email"}
              <span className="copy-icon" aria-hidden="true">
                <svg viewBox="0 0 16 16" focusable="false">
                  <rect x="5" y="2" width="8" height="8" rx="1" />
                  <rect x="2" y="6" width="8" height="8" rx="1" />
                </svg>
              </span>
            </button>
          </div>

          <a className="contact-email" href={`mailto:${email}`}>
            {email}
          </a>

          <nav className="contact-links" aria-label="Contact links">
            <a href={githubUrl} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href={`mailto:${email}`}>
              Email <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>

        <footer className="contact-footer">
          <span>&copy; imtiyaz ansari· 2026</span>
          <a href="#home">
            back to top <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </div>
    </section>
  );
}
