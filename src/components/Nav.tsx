"use client";

import Link from "next/link";
import { scrollToSection } from "@/lib/lenis";

const items = [
  { label: "terminal", id: "terminal" },
  { label: "projects", id: "projects" },
  { label: "about", id: "about" },
  { label: "contact", id: "contact" },
];

export default function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-40 border-b border-term-line/50 bg-[rgba(6,9,7,0.55)] backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <button
          onClick={() => scrollToSection("top")}
          className="text-sm text-term-green transition-opacity hover:opacity-80"
          aria-label="Back to top"
        >
          <span className="text-term-greendim">~/</span>rameez
          <span className="blink ml-0.5" />
        </button>

        <div className="flex items-center gap-2 text-[10px] sm:gap-6 sm:text-sm">
          <Link href="/" className="text-term-green">home</Link>
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => scrollToSection(it.id)}
              className="text-term-dim transition-colors hover:text-term-green"
            >
              <span className="text-term-greendim">./</span>
              {it.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
