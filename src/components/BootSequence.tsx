"use client";

import { useEffect, useState } from "react";

const LINES = [
  "booting rameez.os v1.0.0 ...",
  "loading kernel modules ............ [ OK ]",
  "mounting /projects /about /contact  [ OK ]",
  "starting webgl renderer ........... [ OK ]",
  "establishing secure shell ......... [ OK ]",
  "authenticating guest .............. [ OK ]",
  "launch ./portfolio",
];

export default function BootSequence() {
  const [lines, setLines] = useState<string[]>([]);
  const [hidden, setHidden] = useState(false);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    // Only play once per browser session.
    if (sessionStorage.getItem("booted")) {
      const frame = requestAnimationFrame(() => setSkip(true));
      return () => cancelAnimationFrame(frame);
    }
    document.body.style.overflow = "hidden";

    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      setLines(LINES.slice(0, i + 1));
      i++;
      if (i < LINES.length) {
        t = setTimeout(next, 210 + Math.random() * 160);
      } else {
        t = setTimeout(() => {
          setHidden(true);
          sessionStorage.setItem("booted", "1");
          document.body.style.overflow = "";
        }, 650);
      }
    };
    t = setTimeout(next, 300);

    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  if (skip) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-term-bg px-6 transition-opacity duration-700 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-lg text-xs leading-relaxed sm:text-sm">
        {lines.map((l, idx) => (
          <p key={idx}>
            <span className="text-term-greendim">$ </span>
            <span className="text-term-green glow-soft">{l}</span>
          </p>
        ))}
        <span className="blink text-term-green" />
      </div>
    </div>
  );
}
