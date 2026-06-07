"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A terminal prompt whose command types itself out the first time it scrolls
 * into view. Replaces the static <CommandLine /> in the section headings.
 */
export function TypedCommandLine({
  cmd,
  className = "",
  speed = 55,
}: {
  cmd: string;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [typed, setTyped] = useState("");
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      setTyped(cmd.slice(0, i));
      if (i < cmd.length) {
        i++;
        t = setTimeout(tick, speed);
      } else {
        setDone(true);
      }
    };
    tick();
    return () => clearTimeout(t);
  }, [started, cmd, speed]);

  return (
    <p ref={ref} className={`text-sm sm:text-base ${className}`}>
      <span className="text-term-greendim">rameez@portfolio</span>
      <span className="text-term-dim">:</span>
      <span className="text-term-amber">~</span>
      <span className="text-term-dim">$ </span>
      <span className="text-term-green glow-soft">{typed}</span>
      {started && !done && <span className="blink" />}
    </p>
  );
}
