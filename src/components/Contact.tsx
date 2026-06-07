"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TypedCommandLine } from "./TypedCommandLine";
import ContactForm from "./ContactForm";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const links = [
  {
    label: "github",
    value: "github.com/rameezexe",
    href: "https://github.com/rameezexe",
  },
  {
    label: "email",
    value: "shaikhrameez516@gmail.com",
    href: "mailto:shaikhrameez516@gmail.com",
  },
  {
    label: "resume",
    value: "resume.pdf",
    href: "/resume.pdf",
  },
];

export default function Contact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".contact-reveal", {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="contact"
      className="relative mx-auto max-w-3xl px-5 py-28 sm:py-40"
    >
      <TypedCommandLine cmd="cat contact.txt" className="mb-10" />

      <div className="space-y-3">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-reveal group flex items-baseline gap-3 text-sm sm:text-base"
          >
            <span className="w-16 text-term-dim">{l.label}</span>
            <span className="text-term-dim">→</span>
            <span className="text-term-green transition-colors group-hover:text-term-cyan">
              {l.value}
            </span>
          </a>
        ))}
      </div>

      <div className="contact-reveal">
        <ContactForm />
      </div>

      <p className="contact-reveal mt-16 text-xs text-term-dim">
        <span className="text-term-greendim">rameez@portfolio</span>:
        <span className="text-term-amber">~</span>${" "}
        <span className="blink" />
      </p>
    </section>
  );
}
