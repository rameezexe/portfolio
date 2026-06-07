"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";
import { scrollToSection } from "@/lib/lenis";
import { TypedCommandLine } from "./TypedCommandLine";

type Line = { kind: "in" | "out" | "err"; text: string };

const BANNER = [
  "┌─ rameez.sh ───────────────────────┐",
  "│  developer · security · apps      │",
  "└───────────────────────────────────┘",
  "type 'help' to see what you can do.",
];

const ABOUT = [
  "Rameez Shaikh — a developer who learns by shipping.",
  "Full-stack (Spring + React), real-time desktop apps,",
  "AI tooling, and security / infrastructure labs.",
];

const CONTACT = [
  "github   github.com/rameezexe",
  "email    shaikhrameez516@gmail.com",
];

const HELP = [
  "available commands:",
  "  help            show this list",
  "  whoami          who am i",
  "  ls              list projects",
  "  cat <file>      about.txt | contact.txt",
  "  open <project>  open a project link (e.g. open kitten-buddy)",
  "  goto <section>  projects | about | contact",
  "  neofetch        system info",
  "  date            current date",
  "  clear           clear the screen",
];

export default function InteractiveTerminal() {
  const [history, setHistory] = useState<Line[]>([
    ...BANNER.map((text) => ({ kind: "out" as const, text })),
  ]);
  const [input, setInput] = useState("");
  const [past, setPast] = useState<string[]>([]);
  const [pastIdx, setPastIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [history]);

  function print(lines: Line[]) {
    setHistory((h) => [...h, ...lines]);
  }

  function run(raw: string) {
    const cmd = raw.trim();
    print([{ kind: "in", text: cmd }]);
    if (!cmd) return;

    setPast((p) => [...p, cmd]);
    setPastIdx(-1);

    const [name, ...args] = cmd.split(/\s+/);
    const arg = args.join(" ");

    switch (name.toLowerCase()) {
      case "help":
        return print(HELP.map((text) => ({ kind: "out", text })));
      case "whoami":
        return print([{ kind: "out", text: "rameez — developer · security · apps" }]);
      case "ls":
      case "ll":
        return print(
          projects.map((p) => ({ kind: "out", text: `${p.dir.padEnd(18)} ${p.kind}` }))
        );
      case "cat": {
        if (arg === "about.txt") return print(ABOUT.map((text) => ({ kind: "out", text })));
        if (arg === "contact.txt") return print(CONTACT.map((text) => ({ kind: "out", text })));
        return print([{ kind: "err", text: `cat: ${arg || "?"}: no such file (try about.txt or contact.txt)` }]);
      }
      case "open": {
        const p = projects.find((p) => p.dir === arg || p.dir === `./${arg}` || p.dir.replace("./", "") === arg);
        const link = p?.links[0];
        if (link) {
          window.open(link.href, "_blank", "noopener,noreferrer");
          return print([{ kind: "out", text: `opening ${p!.dir} → ${link.label} ...` }]);
        }
        return print([{ kind: "err", text: `open: '${arg}' not found. try: ls` }]);
      }
      case "goto": {
        if (["projects", "about", "contact"].includes(arg)) {
          scrollToSection(arg);
          return print([{ kind: "out", text: `scrolling to ./${arg} ...` }]);
        }
        return print([{ kind: "err", text: `goto: unknown section '${arg}'` }]);
      }
      case "neofetch":
        return print([
          { kind: "out", text: "   /\\_/\\     rameez@portfolio" },
          { kind: "out", text: "  ( o.o )    ---------------" },
          { kind: "out", text: "   > ^ <     os:    rameez.os v1.0.0" },
          { kind: "out", text: "             shell: rameez.sh" },
          { kind: "out", text: "             stack: react · spring · python · aws" },
          { kind: "out", text: "             uptime: learning, always" },
        ]);
      case "date":
        return print([{ kind: "out", text: new Date().toString() }]);
      case "echo":
        return print([{ kind: "out", text: arg }]);
      case "sudo":
        return print([{ kind: "err", text: "nice try 😏 — permission denied." }]);
      case "clear":
        return setHistory([]);
      case "exit":
        return print([{ kind: "out", text: "there is no escape. (just kidding — scroll up 🐱)" }]);
      default:
        return print([{ kind: "err", text: `bash: ${name}: command not found — type 'help'` }]);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!past.length) return;
      const idx = pastIdx < 0 ? past.length - 1 : Math.max(0, pastIdx - 1);
      setPastIdx(idx);
      setInput(past[idx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (pastIdx < 0) return;
      const idx = pastIdx + 1;
      if (idx >= past.length) {
        setPastIdx(-1);
        setInput("");
      } else {
        setPastIdx(idx);
        setInput(past[idx]);
      }
    }
  }

  return (
    <section id="terminal" className="relative mx-auto max-w-3xl px-5 py-28 sm:py-32">
      <TypedCommandLine cmd="./terminal --interactive   # try it ↓" className="mb-8" />

      <div
        onClick={() => inputRef.current?.focus()}
        className="overflow-hidden rounded-xl border border-term-line bg-[rgba(7,12,9,0.78)] shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-sm"
      >
        <div className="flex items-center gap-2 border-b border-term-line px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-xs text-term-dim">guest@rameez.sh — interactive</span>
        </div>

        <div
          ref={bodyRef}
          className="h-72 space-y-1 overflow-y-auto p-5 text-xs leading-relaxed sm:text-sm"
        >
          {history.map((l, i) => (
            <p key={i} className="whitespace-pre-wrap break-words">
              {l.kind === "in" ? (
                <>
                  <span className="text-term-greendim">guest@rameez.sh</span>
                  <span className="text-term-dim">:</span>
                  <span className="text-term-amber">~</span>
                  <span className="text-term-dim">$ </span>
                  <span className="text-term-green">{l.text}</span>
                </>
              ) : (
                <span className={l.kind === "err" ? "text-[#ff7a85]" : "text-term-dim"}>
                  {l.text}
                </span>
              )}
            </p>
          ))}

          {/* live input line */}
          <div className="flex items-baseline">
            <span className="text-term-greendim">guest@rameez.sh</span>
            <span className="text-term-dim">:</span>
            <span className="text-term-amber">~</span>
            <span className="text-term-dim">$&nbsp;</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              spellCheck={false}
              autoComplete="off"
              aria-label="terminal input"
              className="flex-1 bg-transparent text-term-green caret-term-green outline-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
