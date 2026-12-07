import React, { useEffect, useMemo, useRef, useState } from "react";
import { links, navItems } from "../data/portfolio";
import { copyText } from "../utils";
import "../assets/styles/CommandPalette.scss";

type Cmd = { id: string; group: string; label: string; hint: string; run: () => void };

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const open = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

const COMMANDS: Cmd[] = [
  ...navItems.map(([label, id]) => ({
    id: `go-${id}`,
    group: "Navigate",
    label: `Go to ${label}`,
    hint: `#${id}`,
    run: () => go(id),
  })),
  { id: "go-lab", group: "Navigate", label: "Watch a model train (How I work)", hint: "#how-i-work", run: () => go("how-i-work") },
  { id: "email", group: "Actions", label: "Copy email address", hint: links.email, run: () => copyText(links.email, "Email copied") },
  { id: "call", group: "Actions", label: "Book a 1:1 call", hint: "Calendly", run: () => open(links.calendly) },
  { id: "gh", group: "Links", label: "GitHub", hint: "anika0102", run: () => open(links.github) },
  { id: "li", group: "Links", label: "LinkedIn", hint: "anika-verma", run: () => open(links.linkedin) },
  { id: "src", group: "Links", label: "View this site's source", hint: "GitHub", run: () => open(links.source) },
];

type Props = { open: boolean; onClose: () => void };

function CommandPalette({ open: isOpen, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter((c) => `${c.label} ${c.hint} ${c.group}`.toLowerCase().includes(q));
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-i="${index}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const run = (cmd?: Cmd) => {
    if (!cmd) return;
    onClose();
    setTimeout(cmd.run, 60);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (i + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (i - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[index]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  if (!isOpen) return null;

  let lastGroup = "";

  return (
    <div className="cmdk-overlay" onMouseDown={onClose}>
      <div
        className="cmdk"
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="cmdk-input">
          <span className="cmdk-prompt">&gt;</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search…"
            aria-label="Search commands"
          />
          <kbd>esc</kbd>
        </div>

        <div className="cmdk-list" ref={listRef}>
          {results.length === 0 && <div className="cmdk-empty">No results for “{query}”</div>}
          {results.map((cmd, i) => {
            const header = cmd.group !== lastGroup ? cmd.group : null;
            lastGroup = cmd.group;
            return (
              <React.Fragment key={cmd.id}>
                {header && <div className="cmdk-group">{header}</div>}
                <button
                  data-i={i}
                  className={`cmdk-item${i === index ? " is-active" : ""}`}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => run(cmd)}
                >
                  <span>{cmd.label}</span>
                  <span className="cmdk-hint">{cmd.hint}</span>
                </button>
              </React.Fragment>
            );
          })}
        </div>

        <div className="cmdk-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
