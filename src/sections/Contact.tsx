import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import cvUrl from "../assets/cv/CV_Lutfi_Rizaldi_Mahida.pdf";
import { profile } from "../data/portfolio";

type CopyStatus = "idle" | "copied" | "failed";

const statusMessages: Record<CopyStatus, string> = {
  idle: "",
  copied: "Email address copied to clipboard.",
  failed:
    "Could not copy automatically. Please select the email address above.",
};

const copyToClipboard = async (text: string) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);

  if (!copied) throw new Error("Copy command was rejected by the browser");
};

const Contact = () => {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const resetTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    },
    [],
  );

  const handleCopyEmail = async () => {
    try {
      await copyToClipboard(profile.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }

    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
    }
    resetTimer.current = window.setTimeout(() => setCopyStatus("idle"), 2600);
  };

  const copyLabel =
    copyStatus === "copied"
      ? "Copied"
      : copyStatus === "failed"
        ? "Copy failed"
        : "Copy email";

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">
        <p className="section-tag section-tag--light">
          <span className="section-tag__index">06</span>
          <span className="section-tag__label">Contact</span>
          <span className="section-tag__line" aria-hidden="true" />
        </p>

        <div className="contact__head">
          <h2 id="contact-title" className="section-title">
            Let’s talk about <em>the work.</em>
          </h2>
          <p className="contact__intro">
            For roles, projects, or technical conversations, reach me by email,
            phone, or LinkedIn.
          </p>
        </div>

        <div className="contact__email-row">
          <a className="contact__email" href={`mailto:${profile.email}`}>
            <span>{profile.email}</span>
            <ArrowUpRight strokeWidth={1.25} aria-hidden="true" />
          </a>

          <div className="contact__copy">
            <button
              type="button"
              className="copy-button"
              data-state={copyStatus}
              onClick={handleCopyEmail}
            >
              {copyStatus === "copied" ? (
                <Check size={14} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
              )}
              {copyLabel}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {statusMessages[copyStatus]}
            </span>
          </div>
        </div>

        <ul className="contact__details" aria-label="Contact details">
          <li className="contact__detail">
            <p className="eyebrow">Phone</p>
            <a href={`tel:${profile.phone}`}>{profile.phoneDisplay}</a>
          </li>
          <li className="contact__detail">
            <p className="eyebrow">Location</p>
            <span className="contact__detail-value">{profile.location}</span>
          </li>
          <li className="contact__detail">
            <p className="eyebrow">LinkedIn</p>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.linkedinDisplay}
              <span className="sr-only"> (opens in a new tab)</span>{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li className="contact__detail">
            <p className="eyebrow">GitHub</p>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.githubDisplay}
              <span className="sr-only"> (opens in a new tab)</span>{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>

        <div className="contact__actions">
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--paper"
          >
            View CV
            <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={cvUrl}
            download={profile.cvFileName}
            className="btn btn--outline-light"
          >
            Download CV
            <Download size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
