"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACTS, TOPICS } from "@/lib/data";

export default function Contact() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  const copy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopied(key);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(null), 1600);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: deliver the enquiry (topic + fields) to a backend or email service.
    setSent(true);
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap section-pad contact__inner">
        <div className="contact__copy">
          <span className="eyebrow eyebrow--amber">Contact</span>
          <h2 className="h-big">
            Let&apos;s <span className="serif-it">talk.</span>
          </h2>
          <p id="office" className="contact__addr" style={{ scrollMarginTop: "100px" }}>
            No. A18 Kashim Shetima Plaza, Bama Road, opposite UNIMAID Gate 2, Maiduguri, Borno State, Nigeria.
          </p>
          <div className="contact-list">
            {CONTACTS.map((c) => (
              <div key={c.key} className="contact-row">
                <div className="contact-row__main">
                  <span className="contact-row__label">{c.label}</span>
                  <a href={c.href} className="contact-row__value">
                    {c.value}
                  </a>
                </div>
                <button type="button" className="copy-btn" onClick={() => copy(c.key, c.value)} aria-label={`Copy ${c.label}`}>
                  {copied === c.key ? "Copied ✓" : "Copy"}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-card">
          {sent ? (
            <div className="sent" role="status">
              <span className="sent__title">Message sent.</span>
              <span className="sent__text">Thank you for reaching out. We&apos;ll reply to the email address you provided.</span>
              <button type="button" className="sent__again" onClick={() => setSent(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit}>
              <span className="contact-form__title">Send an enquiry</span>
              <div className="pill-row" role="group" aria-label="Topic">
                {TOPICS.map((t) => (
                  <button key={t} type="button" className="pill pill--dark pill--sm" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                    {t}
                  </button>
                ))}
              </div>
              <div className="contact-form__grid">
                <input className="input-dark" name="name" required placeholder="Name" aria-label="Name" />
                <input className="input-dark" name="email" type="email" required placeholder="Email" aria-label="Email" />
              </div>
              <textarea className="input-dark" name="message" rows={5} required placeholder="How can we help?" aria-label="Message" />
              <div>
                <button type="submit" className="btn-amber">
                  Send message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
