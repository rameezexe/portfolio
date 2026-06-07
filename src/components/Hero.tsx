"use client";

import { useEffect, useState } from "react";

/** Types a string out one character at a time. */
function useTypewriter(text: string, speed = 85, startDelay = 500) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const start = setTimeout(function tick() {
      setOut(text.slice(0, i));
      if (i < text.length) {
        i++;
        timer = setTimeout(tick, speed);
      } else {
        setDone(true);
      }
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearTimeout(timer);
    };
  }, [text, speed, startDelay]);

  return { out, done };
}

function Prompt() {
  return (
    <span>
      <span className="text-term-greendim">rameez@portfolio</span>
      <span className="text-term-dim">:</span>
      <span className="text-term-amber">~</span>
      <span className="text-term-dim">$ </span>
    </span>
  );
}

export default function Hero() {
  const { out, done } = useTypewriter("whoami");

  return (
    <section className="relative flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-2xl">
        {/* terminal window */}
        <div className="overflow-hidden rounded-xl border border-term-line bg-[rgba(7,12,9,0.78)] shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-sm">
          {/* title bar */}
          <div className="flex items-center gap-2 border-b border-term-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-2 text-xs text-term-dim">rameez@portfolio — zsh</span>
          </div>

          {/* body */}
          <div className="space-y-4 p-6 text-sm leading-relaxed sm:text-base">
            <div>
              <Prompt />
              <span className="glow">{out}</span>
              {!done && <span className="blink" />}
            </div>

            {done && (
              <div className="fade-up space-y-3">
                <h1 className="glow text-3xl font-bold tracking-tight sm:text-5xl">
                  Rameez Shaikh
                </h1>
                <p className="text-term-dim">
                  <span className="text-term-cyan">developer</span> ·{" "}
                  <span className="text-term-cyan">security</span> · building
                  small, useful things.
                </p>
                <div className="pt-1">
                  <Prompt />
                  <span className="blink" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* scroll hint */}
        {done && (
          <p className="fade-up mt-8 text-center text-xs tracking-widest text-term-dim">
            ↓ scroll to <span className="text-term-greendim">./projects</span>
          </p>
        )}
      </div>
    </section>
  );
}
