import React, { useEffect, useState } from "react";
import { navItems } from "../data/portfolio";
import { NovaFace, NOVA_OPEN } from "./AvatarChat";
import "../assets/styles/Navigation.scss";

type Props = { onOpenPalette: () => void };

const isMac =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent);

function Navigation({ onOpenPalette }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // highlight the section currently in the middle of the viewport
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["top", ...navItems.map(([, id]) => id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-brand" onClick={close} aria-label="Back to top">
          <span className="nav-mark">AV</span>
          <span className="nav-name">
            anika<span>.verma</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={close}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="nav-search" onClick={onOpenPalette} aria-label="Open command menu">
            <span>Search</span>
            <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
            <kbd>K</kbd>
          </button>
          <button
            type="button"
            className="nav-nova"
            onClick={() => {
              close();
              window.dispatchEvent(new Event(NOVA_OPEN));
            }}
          >
            <NovaFace />
            <span className="long">Talk to my agent Nova</span>
            <span className="short">Ask Nova</span>
          </button>
          <button
            className="nav-burger"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navigation;
