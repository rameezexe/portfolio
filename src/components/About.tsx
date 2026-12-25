"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TypedCommandLine } from "./TypedCommandLine";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const stack = [
  "TypeScript",
  "React / Next.js",
  "Node.js",
  "Java · Spring Boot",
  "Python",
  "AWS",
  "Docker",
  "Linux / security",
  "WebSockets",
  "Postgres / MySQL",
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".about-reveal", {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="about"
      className="relative mx-auto max-w-3xl px-5 py-28 sm:py-36"
    >
      <TypedCommandLine cmd="cat about.txt" className="mb-10" />

      <div className="about-reveal max-w-2xl space-y-4 text-sm leading-relaxed text-term-dim sm:text-base">
        <p>
          I&apos;m <span className="text-term-green">Rameez</span> — a developer
          who learns by shipping real things. I like building across the whole
          stack: full-stack web (
          <span className="text-term-cyan">Spring + React</span>), real-time
          desktop apps, AI tooling, and security / infrastructure labs.
        </p>
        <p>
          Lately I&apos;ve been deep in microservices, a little WebGL, and
          self-hosting my own infrastructure on AWS.
        </p>
      </div>

      <div className="about-reveal mt-8">
        <p className="mb-3 text-xs text-term-dim">{"// stack"}</p>
        <div className="flex flex-wrap gap-2">
          {stack.map((s) => (
            <span
              key={s}
              className="rounded border border-term-line px-2.5 py-1 text-xs text-term-green"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
