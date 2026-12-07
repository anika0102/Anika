import React, { Fragment, useState } from "react";
import { experience, Track, tracks } from "../data/portfolio";
import "../assets/styles/Timeline.scss";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const parse = (ym?: string) => {
  if (!ym) {
    const d = new Date();
    return { y: d.getFullYear(), m: d.getMonth() + 1 };
  }
  const [y, m] = ym.split("-").map(Number);
  return { y, m };
};

const fmt = (ym: string) => {
  const { y, m } = parse(ym);
  return `${MONTHS[m - 1]} ${y}`;
};

const duration = (start: string, end?: string) => {
  const a = parse(start);
  const b = parse(end);
  const total = Math.max(1, b.y * 12 + b.m - (a.y * 12 + a.m) + 1);
  const yrs = Math.floor(total / 12);
  const mos = total % 12;
  return [yrs && `${yrs} yr${yrs > 1 ? "s" : ""}`, mos && `${mos} mo${mos > 1 ? "s" : ""}`].filter(Boolean).join(" ");
};

// "**bold**" → <strong>
const rich = (text: string) =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));

function Timeline() {
  const [lens, setLens] = useState<"all" | Track>("all");

  return (
    <section className="section experience" id="experience" aria-labelledby="xp-title">
      <div className="wrap">
        <div className="section-head split reveal">
          <div className="section-head" style={{ margin: 0 }}>
            <span className="eyebrow"><span className="idx">03</span> Experience</span>
            <h2 className="section-title" id="xp-title">
              Where I've <span className="serif accent">shipped</span> things.
            </h2>
          </div>

          <div className="xp-lens">
            <span className="xp-lens-k" id="lens-label">Hiring for</span>
            <div className="filters" role="group" aria-labelledby="lens-label">
              {tracks.map((t) => (
                <button
                  key={t.key}
                  aria-pressed={lens === t.key}
                  className={lens === t.key ? "active" : ""}
                  onClick={() => setLens(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ol className={`xp-timeline ${lens !== "all" ? "lensed" : ""}`}>
          {experience.map((job) => {
            const current = !job.end;
            return (
              <li className={`xp-item reveal ${current ? "current" : ""}`} key={job.company}>
                <div className="xp-rail" aria-hidden="true">
                  <span className="xp-node" />
                </div>

                <article className="xp-card card spot">
                  <header className="xp-top">
                    <span className="xp-logo">
                      <img src={job.logo} alt={`${job.company} logo`} loading="lazy" />
                    </span>
                    <div className="xp-title">
                      <h3>{job.role}</h3>
                      <span className="xp-company">
                        <strong>{job.company}</strong>
                        <em> · {job.team}</em>
                      </span>
                    </div>
                    <div className="xp-when">
                      <span className="xp-period">
                        {current && <span className="status-dot" />}
                        <time dateTime={job.start}>{fmt(job.start)}</time> –{" "}
                        {job.end ? <time dateTime={job.end}>{fmt(job.end)}</time> : "Present"}
                      </span>
                      <span className="xp-dur">
                        {duration(job.start, job.end)} · {job.location}
                      </span>
                    </div>
                  </header>

                  <div className="xp-main">
                    <div className="xp-content">
                      <p className="xp-summary">{job.summary}</p>
                      <ul className="xp-bullets">
                        {job.bullets.map((b) => (
                          <li key={b.text} className={lens !== "all" && !b.tracks.includes(lens) ? "off" : "on"}>
                            {rich(b.text)}
                          </li>
                        ))}
                      </ul>
                      <div className="tags">
                        {job.tags.map((t) => (
                          <span className="tag" key={t}>{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="xp-highlights">
                      {job.highlights.map((h) => (
                        <div key={h.label}>
                          <strong>{h.value}</strong>
                          <span>{h.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default Timeline;
