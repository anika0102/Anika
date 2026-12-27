import React, { useCallback, useEffect, useRef, useState } from "react";
import { extras, lensPhotos } from "../data/portfolio";
import { prefersReducedMotion } from "../utils";
import "../assets/styles/Extracurricular.scss";

// Whole cycles only, so the same photo never sits next to itself (also across the wrap-around).
const CYCLES = Math.max(2, Math.floor(26 / lensPhotos.length));
const TILES = CYCLES * lensPhotos.length;
const tiles = Array.from({ length: TILES }, (_, i) => i % lensPhotos.length);

// Below this width the title sits above a flat 3D carousel instead of inside the ring.
const STACKED = "(max-width: 900px)";

// fewer tiles on smaller screens so photos don't pile up (still whole cycles)
const tileCount = () => {
  if (window.matchMedia(STACKED).matches) return lensPhotos.length;
  if (window.innerWidth < 1300) return Math.min(TILES, 2 * lensPhotos.length);
  return TILES;
};

/* ------------------------------------------------------------------ */
/* Lightbox: full, uncropped photo with its story                      */
/* ------------------------------------------------------------------ */

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const p = lensPhotos[index];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus?.();
    };
  }, [onClose, onStep]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={p.title} onClick={onClose}>
      <figure className="lightbox-fig" onClick={(e) => e.stopPropagation()}>
        <img key={p.src} src={p.src} alt={p.alt} />
        <figcaption>
          <span className="lightbox-count">
            {String(index + 1).padStart(2, "0")} / {String(lensPhotos.length).padStart(2, "0")}
          </span>
          <strong>{p.title}</strong>
          <span>{p.caption}</span>
          {p.href && (
            <a href={p.href} target="_blank" rel="noopener noreferrer">
              See the project ↗
            </a>
          )}
        </figcaption>
        <button className="lightbox-btn prev" onClick={() => onStep(-1)} aria-label="Previous photo">←</button>
        <button className="lightbox-btn next" onClick={() => onStep(1)} aria-label="Next photo">→</button>
        <button className="lightbox-close" ref={closeRef} onClick={onClose} aria-label="Close">✕</button>
      </figure>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lens ring: photos orbit the title; drag to spin, click to open      */
/* ------------------------------------------------------------------ */

export function Lenses() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const openRef = useRef(setOpen);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + lensPhotos.length) % lensPhotos.length)),
    []
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = prefersReducedMotion();
    const IDLE = 0.00009; // rad / ms
    let base = 0;
    let vel = IDLE;
    let raf = 0;
    let last = 0;
    let visible = false;
    let dragging = false;
    let hovering = false;
    let lastX = 0;
    let downX = 0;
    let downTile = -1;
    let rx = 500;
    let ry = 220;
    let n = TILES;
    let stacked = false;

    const measure = () => {
      const r = stage.getBoundingClientRect();
      stacked = window.matchMedia(STACKED).matches;
      n = tileCount();
      if (stacked) {
        // a flat ellipse below the title: front photos large, back photos small and dim
        rx = r.width * 0.37;
        ry = r.height * 0.17;
      } else {
        rx = Math.min(r.width * 0.45, 620);
        ry = r.height * 0.39;
      }
    };

    const place = () => {
      for (let i = 0; i < TILES; i++) {
        const el = tileRefs.current[i];
        if (!el) continue;
        if (i >= n) {
          el.style.display = "none";
          continue;
        }
        el.style.display = "";
        const a = base + (i / n) * Math.PI * 2;
        const c = Math.cos(a);
        const s = Math.sin(a);
        if (stacked) {
          const d = (s + 1) / 2; // 0 = back (top), 1 = front (bottom)
          el.style.transform =
            `translate3d(${(c * rx).toFixed(1)}px, ${(s * ry).toFixed(1)}px, 0) ` +
            `rotateY(${(-c * 48).toFixed(1)}deg) scale(${(0.6 + 0.45 * d).toFixed(3)}) translate(-50%, -50%)`;
          el.style.zIndex = String(Math.round(d * 20));
          el.style.opacity = (0.35 + 0.65 * d).toFixed(2);
        } else {
          el.style.transform =
            `translate3d(${(c * rx).toFixed(1)}px, ${(s * ry).toFixed(1)}px, 0) ` +
            `rotateY(${(s * 74).toFixed(1)}deg) rotateZ(${(c * s * -14).toFixed(1)}deg) translate(-50%, -50%)`;
          el.style.zIndex = String(Math.round((1 - Math.abs(s)) * 10));
          el.style.opacity = "";
        }
      }
    };

    const frame = (t: number) => {
      const dt = Math.min(48, last ? t - last : 16);
      last = t;
      if (!dragging) {
        // ease toward idle speed; slow right down while a photo is hovered so it's easy to click
        const target = hovering ? IDLE * 0.12 : IDLE;
        vel += (target - vel) * Math.min(1, dt / 900);
        base += vel * dt;
      }
      place();
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    measure();
    place();

    const ro = new ResizeObserver(() => {
      measure();
      place();
    });
    ro.observe(stage);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(raf);
    });
    io.observe(stage);

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = downX = e.clientX;
      const t = (e.target as HTMLElement).closest?.(".lens-tile") as HTMLElement | null;
      downTile = t ? Number(t.dataset.photo) : -1;
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("grabbing");
    };
    const move = (e: PointerEvent) => {
      hovering = !!(e.target as HTMLElement).closest?.(".lens-tile");
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      base += dx * 0.0042;
      vel = dx * 0.00028;
      if (reduce) place();
    };
    const up = (e: PointerEvent) => {
      if (dragging && downTile >= 0 && Math.abs(e.clientX - downX) < 6) openRef.current(downTile);
      dragging = false;
      downTile = -1;
      stage.classList.remove("grabbing");
    };
    const leave = () => {
      hovering = false;
    };
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      stage.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section className="lenses" id="lenses" aria-labelledby="lenses-title">
      <div className="lens-stage" ref={stageRef}>
        <div className="lens-ring">
          {tiles.map((p, i) => (
            <button
              type="button"
              className="lens-tile"
              key={i}
              data-photo={p}
              ref={(el) => (tileRefs.current[i] = el)}
              // keyboard users get one stop per unique photo
              tabIndex={i < lensPhotos.length ? 0 : -1}
              aria-label={`Open photo: ${lensPhotos[p].title}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setOpen(p);
                }
              }}
            >
              <img src={lensPhotos[p].src} alt="" draggable={false} />
            </button>
          ))}
        </div>
      </div>

      <div className="lens-center reveal">
        <span className="eyebrow"><span className="idx">02</span> Beyond the code</span>
        <h2 className="section-title" id="lenses-title">
          Exploring the world through different <span className="serif accent">lenses.</span>
        </h2>
        <p>Hackathons, conferences, mentoring and dance: the people and places that shape how I build.</p>
        <span className="lens-hint">
          <span className="mouse">drag to spin ⟲ · click a photo</span>
          <span className="touch">swipe to spin ⟲ · tap a photo</span>
        </span>
      </div>

      {open !== null && <Lightbox index={open} onClose={close} onStep={step} />}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Hackathons, conferences & community cards                           */
/* ------------------------------------------------------------------ */

function Extracurricular() {
  return (
    <section className="section beyond" id="beyond" aria-labelledby="beyond-title">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow"><span className="idx">03</span> Achievements &amp; community</span>
          <h2 className="section-title" id="beyond-title">
            Wins, conferences &amp; <span className="serif accent">community.</span>
          </h2>
        </div>

        <div className="beyond-grid">
          {extras.map((x, i) => {
            const Tag = (x.link ? "a" : "div") as "a";
            const linkProps = x.link ? { href: x.link.href, target: "_blank", rel: "noopener noreferrer" } : {};
            return (
              <Tag key={x.title} className="beyond-card card spot tilt reveal" data-delay={(i % 4) + 1} {...linkProps}>
                <div className="beyond-media">
                  <img className="beyond-media-bg" src={x.image} alt="" aria-hidden="true" loading="lazy" />
                  <img className="beyond-media-img" src={x.image} alt={x.imageAlt} loading="lazy" />
                  <span className={`beyond-badge ${x.highlight ? "hl" : ""}`}>
                    {x.highlight && "★ "}
                    {x.badge}
                  </span>
                </div>
                <div className="beyond-body">
                  <span className="beyond-sub">{x.subtitle}</span>
                  <h3>{x.title}</h3>
                  <p>{x.description}</p>
                  {x.link && <span className="beyond-link">{x.link.label} ↗</span>}
                </div>
              </Tag>
            );
          })}

          {/* fills the last slot: an invitation instead of an empty gap */}
          <a className="beyond-card beyond-cta card spot tilt reveal" data-delay="4" href="#contact">
            <span className="beyond-cta-orb orb" aria-hidden="true" />
            <span className="beyond-sub">Next up</span>
            <h3>
              Your team, <span className="serif accent">maybe?</span>
            </h3>
            <p>I'm looking for full-time SWE &amp; ML roles in the US. Let's build something.</p>
            <span className="beyond-link">Get in touch →</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Extracurricular;
