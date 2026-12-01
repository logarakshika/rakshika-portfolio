import { useEffect, useRef } from "react";
import {
  siC,
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siNodedotjs,
  siPython,
  siReact,
  siSqlite,
  siStreamlit,
} from "simple-icons";
import ScrollReveal from "./ScrollReveal";

const skillGroups = [
  {
    number: "01",
    title: "Data analytics & databases",
    skills: [
      { name: "Microsoft Excel", fallback: "EX" },
      { name: "SQL", fallback: "SQL" },
      { name: "MySQL", icon: siMysql },
      { name: "SQLite", icon: siSqlite },
      { name: "Python", icon: siPython },
      { name: "Data Analysis", fallback: "DA" },
      { name: "Power BI", fallback: "PBI" },
    ],
  },
  {
    number: "02",
    title: "Programming",
    skills: [
      { name: "Java", fallback: "JV" },
      { name: "C", icon: siC },
      { name: "JavaScript", icon: siJavascript },
    ],
  },
  {
    number: "03",
    title: "Web development & tools",
    skills: [
      { name: "HTML", icon: siHtml5 },
      { name: "CSS", icon: siCss },
      { name: "React", icon: siReact },
      { name: "Node.js", icon: siNodedotjs },
      { name: "Git", icon: siGit },
      { name: "GitHub", icon: siGithub },
      { name: "Streamlit", icon: siStreamlit },
      { name: "VS Code", fallback: "VS" },
      { name: "AWS", fallback: "AWS" },
    ],
  },
];

function SkillItem({ skill }) {
  return (
    <li className="skill-tile">
      <span
        className={`skill-mark${skill.icon ? "" : " skill-mark-fallback"}`}
        aria-hidden="true"
        style={skill.icon ? { "--skill-brand": `#${skill.icon.hex}` } : undefined}
      >
        {skill.icon ? (
          <svg viewBox="0 0 24 24" focusable="false">
            <path d={skill.icon.path} />
          </svg>
        ) : (
          skill.fallback
        )}
      </span>
      <span className="skill-name">{skill.name}</span>
    </li>
  );
}

function SkillCategory({ group, index }) {
  return (
    <section
      className="skill-category"
      style={{ transitionDelay: `${index * 110}ms` }}
      aria-labelledby={`skill-category-${group.number}`}
    >
      <div className="skill-category-heading">
        <span className="skill-category-number">{group.number}</span>
        <h3 id={`skill-category-${group.number}`}>{group.title}</h3>
      </div>
      <ul className="skill-list">
        {group.skills.map((skill) => (
          <SkillItem key={skill.name} skill={skill} />
        ))}
      </ul>
    </section>
  );
}

export default function Skills() {
  const illustrationRef = useRef(null);

  useEffect(() => {
    const illustration = illustrationRef.current;

    if (
      !illustration ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    let animationFrame = 0;
    const updateScrollPosition = () => {
      animationFrame = 0;
      const bounds = illustration.getBoundingClientRect();
      const distanceFromCenter =
        window.innerHeight / 2 - (bounds.top + bounds.height / 2);
      const movement = Math.max(
        -1,
        Math.min(1, distanceFromCenter / window.innerHeight)
      );

      illustration.style.setProperty(
        "--skills-scroll-shift",
        `${movement * 12}px`
      );
    };
    const schedulePositionUpdate = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(updateScrollPosition);
      }
    };

    updateScrollPosition();
    window.addEventListener("scroll", schedulePositionUpdate, { passive: true });
    window.addEventListener("resize", schedulePositionUpdate);

    return () => {
      window.removeEventListener("scroll", schedulePositionUpdate);
      window.removeEventListener("resize", schedulePositionUpdate);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section className="skills-section" id="skills">
      <ScrollReveal className="skills-reveal">
        <div className="skills-container">
          <div className="skills-header section-header">
            <p className="skills-label section-label">03 — SKILLS</p>
            <p className="skills-side section-side">
              Tools I use to turn
              <br />
              ideas into useful work.
            </p>
          </div>

          <div className="skills-title-block">
            <p className="skills-kicker">A considered collection</p>
            <h2 className="section-title">
              A practical
              <br />
              <span>toolkit.</span>
            </h2>
            <p className="skills-intro">
              A hands-on mix of data, machine learning, programming, and web
              tools.
            </p>
          </div>

          <div className="skills-showcase">
            <figure className="skills-visual" ref={illustrationRef}>
              <div className="skills-image-frame">
                <img
                  src="/images/skills-illustration.png"
                  alt="Rakshika holding a laptop, surrounded by floating technology logos"
                  className="skills-illustration-image"
                  decoding="async"
                />
              </div>
            </figure>

            <div className="skills-content">
              <div className="skills-categories">
                {skillGroups.map((group, index) => (
                  <SkillCategory
                    key={group.number}
                    group={group}
                    index={index}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
