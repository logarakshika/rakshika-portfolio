import { useMemo, useState } from "react";
import {
  siGithub,
  siJavascript,
  siReact,
  siTailwindcss,
  siVercel,
  siVite,
} from "simple-icons";
import ScrollReveal from "./ScrollReveal";

const SITE_URL = "https://skill2career.in.net/";
const DOMAIN = "https://skill2career.in.net";

const contributions = [
  {
    number: "01",
    title: "Website Design & Development",
    eyebrow: "UX & Responsive Architecture",
    description:
      "Personally designed and developed the Skill2Career website, focusing on user experience, responsive layouts and website architecture.",
    tools: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    illustration: "responsive",
    category: "design-system architecture",
  },
  {
    number: "02",
    title: "Technology Leadership",
    eyebrow: "CTO & Technical Strategy",
    description:
      "Lead technology decisions and translate organisational requirements into practical digital solutions.",
    tools: ["React", "Vite", "GitHub", "Vercel"],
    illustration: "pipeline",
    category: "architecture",
  },
  {
    number: "03",
    title: "SEO & Digital Presence",
    eyebrow: "Search & Discoverability",
    description:
      "Worked on Google Search Console, XML sitemap, robots.txt, canonical URLs, unique page metadata and social sharing previews.",
    tools: ["JavaScript", "Vercel", "GitHub"],
    illustration: "metadata",
    category: "architecture",
  },
  {
    number: "04",
    title: "Platform Development",
    eyebrow: "Continuous Platform Operations",
    description:
      "Develop and maintain the digital platform that supports Skill2Career's programs, webinars and student initiatives.",
    tools: ["React", "Vite", "Tailwind CSS", "JavaScript", "GitHub", "Vercel"],
    illustration: "modules",
    category: "architecture tech-stack",
  },
];

const technologies = [
  { name: "React", icon: siReact },
  { name: "Vite", icon: siVite },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "JavaScript", icon: siJavascript },
  { name: "GitHub", icon: siGithub },
  { name: "Vercel", icon: siVercel },
];

const filters = [
  { label: "All Cards", value: "all" },
  { label: "Architecture", value: "architecture" },
  { label: "Design System", value: "design-system" },
  { label: "Tech Stack", value: "tech-stack" },
];

function ContributionIllustration({ type }) {
  if (type === "responsive") {
    return (
      <div className="s2c-case-illustration s2c-case-responsive">
        <div className="s2c-case-illustration-label">
          <span>RESPONSIVE LAYOUT SYSTEM</span>
          <strong>320px → 1440px</strong>
        </div>
        <div className="s2c-case-wireframes">
          <div className="s2c-case-desktop-wireframe" aria-label="Desktop layout diagram">
            <div className="s2c-case-wireframe-top"><i /><i /></div>
            <div className="s2c-case-wireframe-columns"><i /><i /><i /></div>
          </div>
          <div className="s2c-case-mobile-wireframe" aria-label="Mobile layout diagram">
            <i className="s2c-case-phone-speaker" />
            <i /><i />
          </div>
        </div>
      </div>
    );
  }

  if (type === "pipeline") {
    return (
      <div className="s2c-case-illustration s2c-case-pipeline">
        <div className="s2c-case-illustration-label">
          <span>EXECUTION PIPELINE</span>
          <strong>Vision → Production</strong>
        </div>
        <div className="s2c-case-pipeline-flow">
          <div><small>01. GOAL</small><b>EdTech Vision</b></div>
          <span aria-hidden="true">→</span>
          <div className="s2c-case-pipeline-core"><small>02. SYSTEM</small><b>Web Architecture</b></div>
          <span aria-hidden="true">→</span>
          <div><small>03. SCALE</small><b>Student Reach</b></div>
        </div>
      </div>
    );
  }

  if (type === "metadata") {
    return (
      <div className="s2c-case-illustration s2c-case-metadata">
        <div className="s2c-case-metadata-top">
          <span><i /> https://skill2career.in.net</span>
          <b>Search metadata</b>
        </div>
        <p>Skill2Career — Acquire Skills. Build Careers.</p>
        <div className="s2c-case-metadata-tags">
          <span>sitemap.xml</span><span>robots.txt</span>
          <span>rel=&quot;canonical&quot;</span><span>og:image</span>
        </div>
      </div>
    );
  }

  return (
    <div className="s2c-case-illustration s2c-case-modules">
      <div className="s2c-case-illustration-label">
        <span>INITIATIVE MODULES</span>
        <strong>Platform components</strong>
      </div>
      <div className="s2c-case-module-grid">
        <div><i /><b>Programs</b><span>Career tracks</span></div>
        <div><i /><b>Webinars</b><span>Live sessions</span></div>
        <div><i /><b>Community</b><span>Student hub</span></div>
      </div>
    </div>
  );
}

function ContributionCard({ contribution, dimmed, highlighted }) {
  return (
    <article
      className={`s2c-case-contribution s2c-case-bento${contribution.number === "01" || contribution.number === "04" ? " is-white" : " is-stone"}${dimmed ? " is-dimmed" : ""}${highlighted ? " is-highlighted" : ""}`}
      data-category={contribution.category}
      data-tools={contribution.tools.join(",")}
    >
      <div className="s2c-case-contribution-copy">
        <div className="s2c-case-card-meta">
          <span className="s2c-case-number">{contribution.number}</span>
          <span>{contribution.eyebrow}</span>
        </div>
        <h3>{contribution.title}</h3>
        <p>{contribution.description}</p>
      </div>
      <ContributionIllustration type={contribution.illustration} />
    </article>
  );
}

function TechnologyPill({ technology, active, onHover, onLeave, onToggle }) {
  return (
    <button
      type="button"
      className={`s2c-case-tech-pill${active ? " is-active" : ""}`}
      onMouseEnter={() => onHover(technology.name)}
      onMouseLeave={onLeave}
      onFocus={() => onHover(technology.name)}
      onBlur={onLeave}
      onClick={() => onToggle(technology.name)}
      aria-pressed={active}
      data-tech={technology.name}
    >
      <span className="s2c-case-tech-icon" aria-hidden="true" style={{ "--tech-color": `#${technology.icon.hex}` }}>
        <svg viewBox="0 0 24 24" focusable="false"><path d={technology.icon.path} /></svg>
      </span>
      <span>{technology.name}</span>
    </button>
  );
}

export default function Skill2Career() {
  const [filter, setFilter] = useState("all");
  const [previewMode, setPreviewMode] = useState("desktop");
  const [hoveredTech, setHoveredTech] = useState(null);
  const [pinnedTech, setPinnedTech] = useState(null);
  const [copyStatus, setCopyStatus] = useState("Copy URL");
  const activeTech = pinnedTech || hoveredTech;

  const cardIsFiltered = (categories) =>
    filter !== "all" && !categories.split(" ").includes(filter);
  const contributionStates = useMemo(
    () => contributions.map((contribution) => ({
      dimmed: Boolean(activeTech && !contribution.tools.includes(activeTech)),
      highlighted: Boolean(activeTech && contribution.tools.includes(activeTech)),
    })),
    [activeTech]
  );

  const toggleTech = (name) => {
    if (pinnedTech === name) {
      setPinnedTech(null);
      setHoveredTech(null);
      return;
    }
    setPinnedTech(name);
  };

  const copyDomain = async () => {
    try {
      await navigator.clipboard.writeText(DOMAIN);
      setCopyStatus("Copied!");
    } catch {
      setCopyStatus("Copy unavailable");
    }
    window.setTimeout(() => setCopyStatus("Copy URL"), 1800);
  };

  return (
    <section className="s2c-case-study" id="leadership" aria-labelledby="s2c-case-study-title">
      <span className="s2c-anchor-alias" id="skill2career" aria-hidden="true" />
      <ScrollReveal>
        <div className="s2c-case-shell">
          <header className="s2c-case-toolbar">
            <div className="s2c-case-breadcrumb">
              <span className="s2c-case-status-dot" />
              <span>Venture Case Study · 01</span>
              <i>/</i>
              <span className="s2c-case-breadcrumb-sub">Founding Product &amp; Engineering</span>
            </div>
            <nav className="s2c-case-filters" aria-label="Case study card filter">
              {filters.map((item) => (
                <button
                  type="button"
                  key={item.value}
                  className={filter === item.value ? "is-active" : ""}
                  onClick={() => setFilter(item.value)}
                  aria-pressed={filter === item.value}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <a className="s2c-case-site-link" href={SITE_URL} target="_blank" rel="noopener noreferrer">
              <span className="s2c-case-status-dot" />
              <span>skill2career.in.net</span><span aria-hidden="true">↗</span>
            </a>
          </header>

          <div className="s2c-case-bento-grid">
            <article
              className={`s2c-case-hero s2c-case-bento${filter !== "all" && !["architecture", "design-system"].includes(filter) ? " is-dimmed" : ""}`}
              data-category="architecture design-system"
            >
              <div className="s2c-case-role-row">
                <span className="s2c-case-role-pill"><i />Co-Founder &amp; Chief Technology Officer</span>
                <span className="s2c-case-meta-tag">EdTech Initiative</span>
              </div>
              <div className="s2c-case-hero-copy">
                <h2 id="s2c-case-study-title">
                  Beyond personal projects.
                  <span>Building something of my own.</span>
                </h2>
                <div className="s2c-case-divider" />
                <div className="s2c-case-narrative">
                  <p className="is-lead">Skill2Career is a student-led EdTech initiative focused on career awareness, technology education and skill development.</p>
                  <p>As Co-Founder and CTO, I lead the technology and website development efforts, translating the organisation&apos;s vision into a functional digital platform.</p>
                  <p>I personally designed and developed the official website, working on its structure, user experience, responsive layouts, technical implementation and online presence.</p>
                </div>
              </div>
              <div className="s2c-case-hero-footer">
                <div className="s2c-case-deliverable">
                  <span>Role Scope</span><b>Product Design, CTO &amp; Full-Stack Web</b>
                </div>
                <i aria-hidden="true" />
                <div className="s2c-case-deliverable">
                  <span>Deliverable</span><b>Official Web Platform &amp; Brand System</b>
                </div>
                <button type="button" className="s2c-case-copy-button" onClick={copyDomain}>{copyStatus}</button>
              </div>
            </article>

            <div className="s2c-case-aside">
              <article
                className={`s2c-case-browser-card s2c-case-bento${filter !== "all" && !["architecture", "design-system"].includes(filter) ? " is-dimmed" : ""}`}
                data-category="architecture design-system"
              >
                <div className="s2c-case-browser-heading">
                  <div><b>LIVE ARTIFACT</b><span>· Interactive Preview</span></div>
                  <div className="s2c-case-view-toggle" role="group" aria-label="Preview viewport">
                    {["desktop", "mobile"].map((mode) => (
                      <button
                        type="button"
                        key={mode}
                        className={previewMode === mode ? "is-active" : ""}
                        onClick={() => setPreviewMode(mode)}
                        aria-pressed={previewMode === mode}
                      >{mode === "desktop" ? "Desktop" : "Mobile"}</button>
                    ))}
                  </div>
                </div>

                <div className={`s2c-case-browser${previewMode === "mobile" ? " is-mobile" : ""}`}>
                  <div className="s2c-case-browser-chrome">
                    <span className="s2c-case-window-dots"><i /><i /><i /></span>
                    <span className="s2c-case-address">skill2career.in.net</span>
                    <span className="s2c-case-official">OFFICIAL WEBSITE</span>
                  </div>
                  <div className="s2c-case-browser-canvas">
                    <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className="s2c-case-homepage-preview" aria-label="Open Skill2Career homepage in a new tab">
                      <img src="/skill2career-home.png" alt="Skill2Career homepage: We Bridge the Gap — Your Institution to Students" loading="lazy" />
                    </a>
                    <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className="s2c-case-browser-cta">
                      <span>Explore Skill2Career</span><span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>

              <article
                className={`s2c-case-tokens-card s2c-case-bento${filter !== "all" && filter !== "design-system" ? " is-dimmed" : ""}`}
                data-category="design-system"
              >
                <div className="s2c-case-tokens-heading">
                  <h3><i />Visual Identity &amp; Tokens</h3><span>UI SYSTEM</span>
                </div>
                <div className="s2c-case-swatches">
                  <div className="s2c-case-swatch is-navy"><small>PRIMARY</small><b>Midnight Ink</b><code>#141824</code></div>
                  <div className="s2c-case-swatch is-gold"><small>ACCENT</small><b>Warm Gold</b><code>#C89B3C</code></div>
                  <div className="s2c-case-swatch is-alabaster"><small>SURFACE</small><b>Alabaster</b><code>#F8F7F4</code></div>
                </div>
                <div className="s2c-case-type-spec">
                  <span><i>Aa</i> Serif Display + Geometric Sans</span><code>12-COL FLUID GRID</code>
                </div>
              </article>
            </div>
          </div>

          <div className="s2c-case-contributions-heading" data-category="architecture design-system">
            <div><span>MY CONTRIBUTIONS</span><h2>Core pillars of product, leadership &amp; engineering</h2></div>
            <p>From the first layout to the platform behind the initiative.</p>
          </div>

          <div className="s2c-case-contributions">
            {contributions.map((contribution, index) => {
              const categories = cardIsFiltered(contribution.category);
              const toolState = contributionStates[index];
              return (
                <ContributionCard
                  key={contribution.number}
                  contribution={contribution}
                  dimmed={categories || toolState.dimmed}
                  highlighted={toolState.highlighted}
                />
              );
            })}
          </div>

          <section
            className={`s2c-case-tech-section s2c-case-bento${filter !== "all" && !["tech-stack", "architecture"].includes(filter) ? " is-dimmed" : ""}`}
            data-category="tech-stack architecture"
            aria-labelledby="s2c-tech-title"
          >
            <div className="s2c-case-tech-copy">
              <div><span id="s2c-tech-title">TECHNOLOGY STACK</span>
                {activeTech && <strong>{activeTech} impact</strong>}
              </div>
              <p>Tools used to build and maintain the platform.<small>(Hover or tap a tool to highlight its contribution pillars)</small></p>
            </div>
            <div className="s2c-case-tech-pills">
              {technologies.map((technology) => (
                <TechnologyPill
                  key={technology.name}
                  technology={technology}
                  active={activeTech === technology.name}
                  onHover={setHoveredTech}
                  onLeave={() => setHoveredTech(null)}
                  onToggle={toggleTech}
                />
              ))}
            </div>
          </section>
        </div>
      </ScrollReveal>
    </section>
  );
}
