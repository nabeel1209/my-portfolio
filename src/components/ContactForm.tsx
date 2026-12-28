"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { portfolio } from "@/data/portfolio";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [again, setAgain] = useState(false);
  const sentMessage = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === "sent") sentMessage.current?.focus();
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.success) {
        setStatus("sent");
        return;
      }
      // 4xx messages tell the visitor what to fix; server faults do not.
      setError(response.status < 500 ? (data?.error ?? "") : "");
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="contact-sent">
        <span className="contact-sent-icon">
          <Check size={22} aria-hidden="true" />
        </span>
        <p ref={sentMessage} tabIndex={-1} role="status">
          <strong>Message sent.</strong> Thank you. I’ll reply to the email
          address you gave.
        </p>
        <button
          type="button"
          className="text-link"
          onClick={() => {
            setAgain(true);
            setStatus("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="contact-field">
        <label htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={100}
          required
          autoFocus={again}
        />
      </div>
      <div className="contact-field">
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </div>
      <div className="contact-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          maxLength={3000}
          required
        />
      </div>
      {/* Spam trap: the API silently drops messages that fill this in. */}
      <div className="contact-trap" aria-hidden="true">
        <label htmlFor="contact-gotcha">Leave this empty</label>
        <input
          id="contact-gotcha"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {status === "error" && (
        <p className="contact-error" role="alert">
          {error || (
            <>
              Your message couldn’t be sent. Try again, or email me at{" "}
              <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>.
            </>
          )}
        </p>
      )}
      {/* Not `disabled`: that would drop keyboard focus. onSubmit ignores repeats. */}
      <button
        type="submit"
        className="button button-light"
        aria-disabled={status === "sending"}
      >
        <span className="cta-arrow">
          <ArrowUpRight size={24} aria-hidden="true" />
        </span>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
