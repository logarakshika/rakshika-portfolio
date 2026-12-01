import { useState } from "react";

const methodology = [
  {
    key: "ask",
    number: "01",
    label: "ASK",
    badge: "Stage 01 · Problem Framing",
    description:
      "Define stakeholder objectives, surface hidden assumptions, and structure ambiguous business challenges into measurable hypotheses.",
    deliverable: "KPI Tree & Scope",
  },
  {
    key: "analyze",
    number: "02",
    label: "ANALYZE",
    badge: "Stage 02 · Exploration & Modeling",
    description:
      "Query, clean, and model multi-source datasets using SQL and Python to uncover statistically significant drivers and anomalies.",
    deliverable: "SQL + Python EDA",
  },
  {
    key: "act",
    number: "03",
    label: "ACT",
    badge: "Stage 03 · Data Storytelling",
    description:
      "Translate analytical findings into executive-ready Power BI dashboards and clear recommendations that drive confident decisions.",
    deliverable: "Interactive BI Story",
  },
];

export default function Hero() {
  const [activeStep, setActiveStep] = useState(0);
  const step = methodology[activeStep];

  const moveStep = (event, index) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + methodology.length) % methodology.length;
    setActiveStep(nextIndex);
    event.currentTarget.parentElement?.querySelectorAll("[role='tab']")[nextIndex]?.focus();
  };

  return (
    <div className="editorial-hero">
      <div className="editorial-hero-grid">
        <article className="editorial-hero-narrative editorial-bento-card">
          <div className="editorial-hero-meta">
            <span className="editorial-availability"><i />Open to Data &amp; Business Analyst Roles</span>
            <span className="editorial-overline">Business Analysis · Data Storytelling</span>
          </div>

          <div className="editorial-hero-copy">
            <h1>Logarakshika <span>A.</span></h1>
            <p className="editorial-hero-tagline">Making data useful for people.</p>
            <p className="editorial-hero-description">
              I bring curiosity, structured thinking, and technology together to turn complex questions into clear, actionable insights.
            </p>
          </div>

          <section className="editorial-methodology" aria-label="Analytical methodology">
            <div className="editorial-methodology-heading">
              <span>Analytical Methodology</span>
              <span className="editorial-step-badge" aria-live="polite">{step.badge}</span>
            </div>
            <div className="editorial-step-tabs" role="tablist" aria-label="Ask, analyze, act process">
              {methodology.map((item, index) => (
                <button
                  type="button"
                  role="tab"
                  key={item.key}
                  id={`method-tab-${item.key}`}
                  aria-selected={activeStep === index}
                  aria-controls="method-step-panel"
                  tabIndex={activeStep === index ? 0 : -1}
                  className={activeStep === index ? "is-active" : ""}
                  onClick={() => setActiveStep(index)}
                  onKeyDown={(event) => moveStep(event, index)}
                >
                  <span>{item.number}</span>{item.label}
                </button>
              ))}
            </div>
            <div className="editorial-step-detail" id="method-step-panel" role="tabpanel" aria-labelledby={`method-tab-${step.key}`}>
              <p>{step.description}</p>
              <span>{step.deliverable}</span>
            </div>
          </section>

          <div className="editorial-hero-actions">
            <a
              className="editorial-resume-button"
              href="/resume.pdf"
              download="Logarakshika_A_Resume.pdf"
            >
              Download Resume <span aria-hidden="true">↓</span>
            </a>
            <a className="editorial-contact-button" href="#contact">
              Let&apos;s Talk <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>

        <div className="editorial-hero-aside">
          <div className="editorial-portrait-wrap">
            <img
              className="editorial-id-card"
              src="/id-card.png"
              alt="Logarakshika A's Business Analyst ID card with contact details"
              fetchPriority="high"
            />

            <aside className="editorial-insight-card editorial-id-insight" aria-label="Insight: Find the signal">
              <div className="editorial-insight-heading">
                <span>INSIGHT / 01</span><i />
              </div>
              <p>Find the <strong>signal.</strong></p>
              <div className="editorial-insight-chart" aria-hidden="true">
                {[36, 58, 44, 76, 92, 66, 100].map((height, index) => (
                  <i key={index} style={{ "--bar-height": `${height}%`, "--bar-delay": `${index * 60}ms` }} />
                ))}
              </div>
            </aside>
          </div>

          <div className="editorial-quick-stats">
            <article className="editorial-stat-card editorial-bento-card">
              <div><span>FOCUS</span><i /></div>
              <p>SQL · Power BI · Python</p>
            </article>
            <article className="editorial-stat-card editorial-bento-card">
              <div><span>BASED IN</span><i /></div>
              <p>Chennai · Portfolio 2026</p>
            </article>
          </div>
        </div>
      </div>

      <div className="editorial-hero-footer">
        <a href="#about"><span>Scroll to explore</span><i aria-hidden="true">↓</i></a>
        <span>Curated Case Studies &amp; Analytics</span>
      </div>
    </div>
  );
}
