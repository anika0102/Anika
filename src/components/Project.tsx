import React, { useMemo, useState } from "react";
import { links, projects, ProjectCategory } from "../data/portfolio";
import "../assets/styles/Project.scss";

// decorative contribution grid for the GitHub card (deterministic, so it never flickers)
const CELLS = Array.from({ length: 7 * 34 }, (_, i) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  const r = x - Math.floor(x);
  return r < 0.38 ? 0 : r < 0.62 ? 1 : r < 0.8 ? 2 : r < 0.93 ? 3 : 4;
});

const FILTERS: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ml", label: "Machine learning" },
  { key: "systems", label: "Systems" },
  { key: "web", label: "Full-stack" },
];

function Project() {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  const list = useMemo(
    () =>
      projects
        .map((p, i) => ({ ...p, n: i + 1 }))
        .filter((p) => filter === "all" || p.categories.includes(filter)),
    [filter]
  );

  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="section-head split reveal">
          <div className="section-head" style={{ margin: 0 }}>
            <span className="eyebrow"><span className="idx">04</span> Projects</span>
            <h2 className="section-title" id="projects-title">
              Selected <span className="serif accent">work.</span>
            </h2>
          </div>

          <div className="filters" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const count =
                f.key === "all" ? projects.length : projects.filter((p) => p.categories.includes(f.key as ProjectCategory)).length;
              return (
                <button
                  key={f.key}
                  role="tab"
                  aria-selected={filter === f.key}
                  className={filter === f.key ? "active" : ""}
                  onClick={() => setFilter(f.key)}
                >
                  {f.label}
                  <span>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-grid reveal" data-delay="1">
          {list.map((p) => {
            const primary = p.links[0]?.href;
            return (
              <article
                className="project-card card spot tilt"
                key={p.title}
              >
                <a className="project-media" href={primary} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                  <img src={p.image} alt={p.imageAlt} loading="lazy" />
                  <span className="project-badges">
                    {p.winner && <span className="project-winner">🏆 Winner</span>}
                    <span className="project-num">P/{String(p.n).padStart(2, "0")}</span>
                  </span>
                </a>

                <div className="project-body">
                  <span className="project-kind">{p.kind}</span>
                  <h3>
                    <a href={primary} target="_blank" rel="noopener noreferrer">
                      {p.title}
                      <span className="ext">↗</span>
                    </a>
                  </h3>
                  <p className="project-hook">{p.hook}</p>
                  <ul className="project-bullets">
                    {p.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>

                  {p.metrics.length > 0 && (
                    <div className="project-metrics">
                      {p.metrics.map((m) => (
                        <div key={m.label}>
                          <strong>{m.value}</strong>
                          <span>{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="project-foot">
                    <div className="tags">
                      {p.tags.map((t) => (
                        <span className="tag" key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* closes the last row so the grid always ends flush */}
          <a
            className="project-more card spot tilt"
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{ "--s3": (3 - (list.length % 3)) % 3 || 3, "--s2": (2 - (list.length % 2)) % 2 || 2 } as React.CSSProperties}
          >
            <span className="contrib" aria-hidden="true">
              {CELLS.map((l, i) => (
                <i key={i} className={`l${l}`} />
              ))}
            </span>
            <span className="project-kind">More on GitHub</span>
            <h3>
              Code, experiments &amp; <span className="serif accent">side quests.</span>
            </h3>
            <p className="project-more-text">
              The source behind these projects, plus coursework, research code and hackathon builds.
            </p>
            <span className="project-more-link">github.com/anika0102 ↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Project;
