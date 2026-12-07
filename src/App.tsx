import React, { useCallback, useEffect, useState } from "react";
import {
  Navigation,
  CommandPalette,
  Main,
  TrainingLab,
  Timeline,
  Project,
  ExtraCurricular,
  Lenses,
  Contact,
  Footer,
  AvatarChat,
} from "./components";
import { initAnalytics, track } from "./analytics";
import "./index.scss";

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  // Visitor stats + counts of outbound clicks (LinkedIn, GitHub, Calendly, email…)
  useEffect(() => {
    initAnalytics();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      if (a.protocol === "mailto:") track("click-email");
      else if (a.host && a.host !== window.location.host) track(`click-${a.host.replace(/^www\./, "")}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // ⌘K / Ctrl+K opens the command menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll-reveal: add .in to every .reveal element as it enters the viewport
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Cursor spotlight: feed pointer coordinates to any .spot card under the cursor
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(".spot") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Interactive layer: 3D tilt on .tilt cards, magnetic pull on .magnetic buttons
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    let tiltEl: HTMLElement | null = null;
    let magEl: HTMLElement | null = null;

    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.transform = "";
      el.classList.remove("tilting");
    };

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;

      const t = target?.closest?.(".tilt") as HTMLElement | null;
      if (t !== tiltEl) {
        reset(tiltEl);
        tiltEl = t;
      }
      if (t) {
        const r = t.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        t.classList.add("tilting");
        t.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) translateY(-4px)`;
      }

      const m = target?.closest?.(".magnetic") as HTMLElement | null;
      if (m !== magEl) {
        if (magEl) magEl.style.transform = "";
        magEl = m;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        m.style.transform = `translate(${(dx * 0.18).toFixed(1)}px, ${(dy * 0.28).toFixed(1)}px)`;
      }
    };
    const onLeave = () => {
      reset(tiltEl);
      tiltEl = null;
      if (magEl) magEl.style.transform = "";
      magEl = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Scroll progress bar
  useEffect(() => {
    const bar = document.querySelector(".scroll-progress") as HTMLElement | null;
    if (!bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Toasts
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const onToast = (e: Event) => {
      setToastMsg((e as CustomEvent<string>).detail);
      clearTimeout(t);
      t = setTimeout(() => setToastMsg(null), 2200);
    };
    window.addEventListener("app:toast", onToast);
    return () => {
      window.removeEventListener("app:toast", onToast);
      clearTimeout(t);
    };
  }, []);

  return (
    <div className="app">
      <div className="scroll-progress" aria-hidden="true" />
      <Navigation onOpenPalette={openPalette} />
      <main>
        <Main />
        <TrainingLab />
        <Lenses />
        <Timeline />
        <Project />
        <ExtraCurricular />
        <Contact />
      </main>
      <Footer />
      <AvatarChat />
      <CommandPalette open={paletteOpen} onClose={closePalette} />
      <div className={`toast ${toastMsg ? "show" : ""}`} role="status" aria-live="polite">
        <span className="check">✓</span>
        {toastMsg}
      </div>
    </div>
  );
}

export default App;
