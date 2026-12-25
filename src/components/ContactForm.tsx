"use client";

import { useState } from "react";

// Set NEXT_PUBLIC_FORMSPREE_ENDPOINT (e.g. https://formspree.io/f/abcd) to send
// real emails. Until then, the form falls back to opening the visitor's mail app.
const ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name || !email || !message) return;

    if (!ENDPOINT) {
      window.location.href = `mailto:shaikhrameez516@gmail.com?subject=${encodeURIComponent(
        `portfolio · ${name}`,
      )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });
      if (res.ok) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full rounded border border-term-line bg-transparent px-3 py-2 text-sm text-term-green caret-term-green outline-none transition-colors placeholder:text-term-dim focus:border-term-greendim";

  return (
    <form onSubmit={onSubmit} className="mt-10 space-y-3">
      <p className="text-xs text-term-dim">
        {ENDPOINT ? "Project inquiry" : "This opens a draft in your email app."}
      </p>
      <input
        className={field}
        required
        aria-label="Name"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        spellCheck={false}
      />
      <input
        className={field}
        type="email"
        required
        aria-label="Email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        spellCheck={false}
      />
      <textarea
        className={`${field} min-h-24 resize-y`}
        required
        aria-label="Project details"
        placeholder="Tell me about your project"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <div aria-live="polite" className="flex items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded border border-term-greendim/50 px-4 py-1.5 text-sm text-term-green transition-colors hover:bg-term-greendim/10 disabled:opacity-50"
        >
          {ENDPOINT ? "Send inquiry" : "Open email draft ↗"}
        </button>
        {status === "sending" && (
          <span className="text-xs text-term-dim">&gt; sending…</span>
        )}
        {status === "sent" && (
          <span className="text-xs text-term-green">&gt; message sent ✓</span>
        )}
        {status === "error" && (
          <span className="text-xs text-[#ff7a85]">
            &gt; failed — email me directly instead
          </span>
        )}
      </div>
    </form>
  );
}
