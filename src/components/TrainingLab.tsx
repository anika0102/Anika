import React, { useEffect, useMemo, useRef, useState } from "react";
import NeuralCanvas from "./NeuralCanvas";
import { runs, workflow } from "../data/portfolio";
import { prefersReducedMotion } from "../utils";
import "../assets/styles/TrainingLab.scss";

// A real problem goes in (input node) → the network trains (illustrative curve)
// → the orb "ships" the real result. Then it moves on to the next problem.
const EPOCHS = 32;
const STEP_MS = 110;
const TYPE_MS = 24;
const HOLD_MS = 7000;
const ROW_H = 46;
const ROW_H_COMPACT = 30; // phones: problems become a chip row, the network gets the full width
const COMPACT = "(max-width: 760px)";
const W = 300;
const H = 70;

const noise = (i: number) => {
  const s = Math.sin(i * 12.9898) * 43758.5453;
  return s - Math.floor(s) - 0.5;
};

const makeCurve = (seed: number) => {
  const rate = 4.2 + (seed % 3) * 1.3;
  const ceil = 0.9 + ((seed * 7) % 9) / 100;
  return Array.from({ length: EPOCHS + 1 }, (_, e) => ({
    down: 0.05 + 1.9 * Math.exp(-e / rate) + noise(e + seed * 31) * 0.07 * Math.exp(-e / 18),
    up: Math.min(0.995, ceil - 0.6 * Math.exp(-e / (rate + 1.5)) + noise(e + seed * 57) * 0.01),
  }));
};
const curves = runs.map((_, i) => makeCurve(i + 1));

const x = (e: number) => (e / EPOCHS) * W;
const yDown = (v: number) => 5 + (1 - v / 2.1) * (H - 10);
const yUp = (v: number) => 5 + (1 - v) * (H - 10);
const pathTo = (c: { down: number; up: number }[], upto: number, key: "down" | "up") =>
  c
    .slice(0, upto + 1)
    .map((p, e) => `${e === 0 ? "M" : "L"}${x(e).toFixed(1)},${(key === "down" ? yDown(p.down) : yUp(p.up)).toFixed(1)}`)
    .join(" ");

const Check = () => (
  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function TrainingLab() {
  const reduce = useMemo(prefersReducedMotion, []);
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(reduce ? 999 : 0);
  const [epoch, setEpoch] = useState(reduce ? EPOCHS : 0);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [compact, setCompact] = useState(() => window.matchMedia(COMPACT).matches);
  const ref = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const rowH = compact ? ROW_H_COMPACT : ROW_H;

  useEffect(() => {
    const mq = window.matchMedia(COMPACT);
    const on = () => setCompact(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // keep the active problem chip in view on phones (scrolls the row only, never the page)
  useEffect(() => {
    const row = chipsRef.current;
    if (!compact || !row) return;
    const chip = row.children[idx] as HTMLElement | undefined;
    if (chip) row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [idx, compact]);

  const run = runs[idx];
  const q = run.question;
  const framing = typed < q.length;
  const released = epoch >= EPOCHS;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // type the question → train epoch by epoch → ship → hold → next problem
  useEffect(() => {
    if (reduce || !inView) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    if (framing) {
      t = setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 300 : TYPE_MS);
    } else if (epoch < EPOCHS) {
      t = setTimeout(() => setEpoch((e) => e + 1), epoch === 0 ? 420 : STEP_MS);
    } else if (!hovered) {
      t = setTimeout(() => {
        setIdx((i) => (i + 1) % runs.length);
        setTyped(0);
        setEpoch(0);
      }, HOLD_MS);
    }
    return () => clearTimeout(t);
  }, [typed, framing, epoch, inView, hovered, reduce]);

  const select = (i: number) => {
    setIdx(i);
    setTyped(reduce ? 999 : 0);
    setEpoch(reduce ? EPOCHS : 0);
  };

  const curve = curves[idx];
  const p = curve[epoch];
  const stage = Math.min(3, Math.floor((epoch / EPOCHS) * 4));
  const step = framing ? 0 : released ? 3 : epoch < EPOCHS * 0.3 ? 1 : 2;
  const status = framing ? "framing" : released ? "shipped" : run.verb.toLowerCase();

  return (
    <section className="section lab-section" id="how-i-work" aria-labelledby="lab-title">
      <div className="wrap">
        <div className="section-head split reveal">
          <div className="section-head" style={{ margin: 0 }}>
            <span className="eyebrow"><span className="idx">01</span> How I work</span>
            <h2 className="section-title" id="lab-title">
              <span className="dim-line">From a real-world problem</span> to a model in{" "}
              <span className="serif accent">production.</span>
            </h2>
          </div>
          <p className="lede">
            Every input below is a real problem from my work. Pick one and watch it move through the
            loop I use on the job, ending with the actual result.
          </p>
        </div>

        <div
          className="lab card reveal"
          data-delay="1"
          ref={ref}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          <div className="lab-progress" style={{ transform: `scaleX(${released ? 1 : epoch / EPOCHS})` }} />

          <div className="lab-ask">
            <span className="lab-ask-k">Problem</span>
            <p className="lab-ask-q" aria-live="polite">
              <span className="sr-only">{q}</span>
              <span aria-hidden="true">
                {q.slice(0, typed)}
                {framing && <span className="caret" />}
              </span>
            </p>
            <span className="lab-ask-src">{run.source}</span>
          </div>

          <div className="lab-body">
            <div className="lab-inputs" role="tablist" aria-label="Choose a problem" ref={chipsRef}>
              {runs.map((r, i) => (
                <button
                  key={r.id}
                  role="tab"
                  aria-selected={i === idx}
                  className={i === idx ? "active" : ""}
                  style={compact ? undefined : { height: ROW_H }}
                  onClick={() => select(i)}
                >
                  <span className="l">{r.label}</span>
                  <span className="s">{r.source}</span>
                </button>
              ))}
            </div>

            <div className="lab-net">
              <NeuralCanvas
                key={reduce ? run.id : "net"}
                inputs={runs.length}
                active={idx}
                released={released}
                running={inView && !framing}
                rowH={rowH}
                outPad={58}
                hideOutput
                onSelect={select}
              />
              <div className={`lab-orb-wrap ${status}`}>
                <div className="lab-orb orb" />
                <span className="lab-orb-label">{released ? "✓ shipped" : "model"}</span>
              </div>
            </div>

            <div className="lab-card">
              <div className="lab-card-head">
                <code>run/{run.id}</code>
                <span className={`lab-status ${released ? "ok" : "busy"}`}>
                  <span className="dot" />
                  {status}
                </span>
              </div>

              {released ? (
                <div className="lab-ship" key={run.id}>
                  <span className="lab-ship-src">{run.source}</span>
                  <h3>{run.shipped.title}</h3>
                  <p>{run.shipped.outcome}</p>
                  <div className="lab-ship-metrics">
                    {run.shipped.metrics.map((m) => (
                      <div key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                  <a
                    className="lab-ship-link"
                    href={run.shipped.link.href}
                    {...(run.shipped.link.href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    {run.shipped.link.label} {run.shipped.link.href.startsWith("#") ? "↓" : "↗"}
                  </a>
                </div>
              ) : (
                <>
                  <ul className="lab-pipeline" aria-label="Pipeline stages">
                    {run.pipeline.map((s, i) => {
                      const state = framing ? "" : i < stage ? "done" : i === stage ? "active" : "";
                      return (
                        <li key={s} className={state}>
                          <span className="ic">{state === "done" ? <Check /> : <i />}</span>
                          {s}
                        </li>
                      );
                    })}
                  </ul>
                  <div className="lab-chart">
                    <div className="lab-chart-head">
                      <span>
                        epoch <b>{String(epoch).padStart(2, "0")}</b>/{EPOCHS}
                      </span>
                      <span className="lg">
                        <i className="l-down" />
                        {run.curve[0]} ↓<i className="l-up" />
                        {run.curve[1]} ↑
                      </span>
                    </div>
                    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
                      {[0.33, 0.66].map((g) => (
                        <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} className="grid" />
                      ))}
                      <path d={pathTo(curve, epoch, "up")} className="line-up" />
                      <path d={pathTo(curve, epoch, "down")} className="line-down" />
                      <circle cx={x(epoch)} cy={yDown(p.down)} r="2.6" className="head-down" />
                      <circle cx={x(epoch)} cy={yUp(p.up)} r="2.6" className="head-up" />
                    </svg>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <ol className="lab-steps reveal" data-delay="2" aria-label="My engineering loop">
          {workflow.map((s, i) => (
            <li key={s.n} className={i === step ? "active" : i < step ? "done" : ""}>
              <span className="n">{s.n}</span>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default TrainingLab;
