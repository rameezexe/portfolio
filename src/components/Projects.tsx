"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/projects";
import { TypedCommandLine } from "./TypedCommandLine";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Projects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 56,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="projects"
      className="relative mx-auto max-w-3xl px-5 py-28 sm:py-36"
    >
      <TypedCommandLine cmd="ls -la projects/" className="mb-12" />

      <div className="space-y-6">
        {projects.map((p) => (
          <article
            key={p.dir}
            className="project-card rounded-xl border border-term-line bg-[rgba(8,14,10,0.6)] p-6 backdrop-blur-sm transition-colors hover:border-term-greendim"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-lg sm:text-xl">
                <span className="mr-2 text-term-dim">{p.index}</span>
                <span className="text-term-green">{p.dir}</span>
              </h3>
              <span className="whitespace-nowrap text-xs text-term-amber">
                {p.kind}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-term-dim">
              {p.blurb}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded border border-term-line px-2 py-0.5 text-xs text-term-cyan"
                >
                  #{t}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded border border-term-greendim/40 px-3 py-1 text-sm text-term-green transition-colors hover:border-term-green hover:bg-term-greendim/10"
                >
                  [ {l.label} ]
                </a>
              ))}
              {p.note && <span className="text-xs text-term-dim">{"// "}{p.note}</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
