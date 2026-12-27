import React, { useRef, useState } from "react";
import Typewriter from "typewriter-effect";
import CopyCommand from "./CopyCommand";
import { rich } from "./rich";
import { intro, links, marquee, projects, roles } from "../data/portfolio";
import portrait from "../assets/images/anika-portrait.jpg";
import "../assets/styles/Main.scss";

const Arrow = () => (
  <svg className="arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// a handful of project shots for the back of the photo
const workShots = projects.slice(0, 6);

function Main() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  // gentle 3D tilt of the portrait orb toward the cursor
  const onMove = (e: React.PointerEvent) => {
    const el = portraitRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
    const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
    el.style.setProperty("--tx", `${(-dy * 10).toFixed(2)}deg`);
    el.style.setProperty("--ty", `${(dx * 12).toFixed(2)}deg`);
  };

  return (
    <section className="hero" id="top" onPointerMove={onMove} aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid-lines" />
        <div className="hero-glow" />
      </div>

      <div className="wrap hero-layout">
        <div className="hero-copy">
          <div className="hero-id reveal">
            <span className="hero-name">Anika Verma</span>
            <span className="hero-status">
              <span className="status-dot" />
              Open to full-time SWE &amp; ML roles · United States
            </span>
          </div>

          <h1 className="hero-title reveal" data-delay="1">
            <span className="line">I build ML models</span>{" "}
            <span className="line">
              and the <span className="serif accent">systems</span>
            </span>{" "}
            <span className="line">that run them.</span>
          </h1>

          <p className="hero-tagline reveal" data-delay="2">
            {intro.tagline}
          </p>

          <p className="hero-lede reveal" data-delay="2">
            {rich(intro.lede)}
          </p>

          <div className="hero-ctas reveal" data-delay="3">
            <a className="btn btn-primary magnetic" href="#projects">
              See my work <Arrow />
            </a>
            <CopyCommand className="hero-copy-cmd" command="contact --email" value={links.email} />
          </div>
        </div>

        <div className="hero-visual reveal" data-delay="1">
          <div className={`portrait ${flipped ? "flipped" : ""}`} ref={portraitRef}>
            <div className="portrait-aura iri" aria-hidden="true" />
            <div className="portrait-ring iri" aria-hidden="true" />
            <div
              className="portrait-photo"
              // mouse users flip on hover (CSS); touch users tap to flip
              onClick={() => {
                if (!window.matchMedia("(hover: hover)").matches) setFlipped((f) => !f);
              }}
            >
              <div className="portrait-flip">
                <div className="pf-face pf-front">
                  <img
                    src={portrait}
                    alt="Anika Verma, software and machine learning engineer, at the Golden Gate Bridge"
                    width={420}
                    height={420}
                  />
                </div>
                <div className="pf-face pf-back" aria-hidden={!flipped}>
                  <div className="work-tilt">
                    <div className="work-ring">
                      {workShots.map((p, i) => (
                        <span className="work-tile" key={p.title} style={{ "--i": i } as React.CSSProperties}>
                          <img src={p.image} alt="" loading="lazy" draggable={false} />
                        </span>
                      ))}
                    </div>
                  </div>
                  <a className="work-label" href="#projects" tabIndex={flipped ? 0 : -1} onClick={(e) => e.stopPropagation()}>
                    <span>Selected work</span>
                    <strong>{projects.length} projects →</strong>
                  </a>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="portrait-flip-btn"
              aria-pressed={flipped}
              aria-label={flipped ? "Show my photo" : "Flip to see my work"}
              onClick={() => setFlipped((f) => !f)}
            >
              ↻
            </button>
            <span className="portrait-chip c1">
              <b>MS CS</b> · USC ’26
            </span>
            <span className="portrait-chip c2">
              <b>2×</b> hackathon winner
            </span>
            <span className="portrait-chip c3">
              SWE · <b>ML</b> · Data
            </span>
          </div>

          <div className="hero-role">
            <span className="prompt">anika@usc:~$</span>
            <Typewriter options={{ strings: roles, autoStart: true, loop: true, delay: 55, deleteSpeed: 28 }} />
          </div>
        </div>
      </div>

      <div className="marquee" aria-label="Technologies I use">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} aria-hidden={i >= marquee.length}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Main;
