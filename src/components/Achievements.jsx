import { useEffect, useRef, useState } from "react";

const achievements = [
  {
    number: "01",
    title: "2nd Prize",
    event: "Eureka",
    category: "COMPETITION RECOGNITION",
    description: "Second Prize at Eureka.",
    image: "/certificates/eureka.png",
    imageAlt: "Eureka prize presentation photograph",
  },
  {
    number: "02",
    title: "Special Mention + ₹10,000",
    event: "TNWISE Hackathon",
    category: "HACKATHON RECOGNITION",
    description: "Special Mention and ₹10,000 at the TNWISE Hackathon.",
    image: "/certificates/tnwise.png",
    imageAlt: "TNWISE Hackathon team receiving a ₹10,000 award cheque",
  },
  {
    number: "03",
    title: "State-Level Participant",
    event: "NimirNthu Nil Hackathon",
    category: "STATE-LEVEL HACKATHON",
    description: "State-Level Participant at the NimirNthu Nil Hackathon.",
    image: "/certificates/nimirthu-nil.png",
    imageAlt: "NimirNthu Nil Hackathon participant recognition photograph",
  },
  {
    number: "04",
    title: "Best Presentation Award",
    event: "Thinkathon 9.0",
    category: "PRESENTATION AWARD",
    description: "Best Presentation Award at Thinkathon 9.0.",
    image: "/certificates/Thinkathon.jpeg",
    imageAlt: "Thinkathon 9.0 award presentation photograph",
  },
];

export default function Achievements() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const activeIndex = Math.min(
    achievements.length - 1,
    Math.round(progress)
  );
  const normalizedProgress = progress / (achievements.length - 1);
  const timelineInset = typeof window !== "undefined" && window.innerWidth <= 700 ? 18 : 21;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const bounds = section.getBoundingClientRect();
      const scrollDistance = section.offsetHeight - window.innerHeight;
      const travelled = Math.min(Math.max(-bounds.top, 0), scrollDistance);
      setProgress(
        scrollDistance > 0
          ? (travelled / scrollDistance) * (achievements.length - 1)
          : 0
      );
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const goToAchievement = (index) => {
    const section = sectionRef.current;
    if (!section) return;

    const scrollDistance = section.offsetHeight - window.innerHeight;
    const target =
      window.scrollY +
      section.getBoundingClientRect().top +
      (scrollDistance * index) / (achievements.length - 1);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({ top: target, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      className="achievements-showcase"
      id="awards"
      ref={sectionRef}
      style={{ "--achievement-progress": progress / (achievements.length - 1) }}
      aria-label="Achievements"
    >
      <span className="awards-anchor-alias" id="achievements" aria-hidden="true" />
      <div className="achievements-stage">
        <div className="achievements-stage-header">
            <p className="achievements-kicker">06 — ACHIEVEMENTS</p>
          <p className="achievements-intro">Recognition earned along the way.</p>
        </div>

        <div className="achievements-showcase-grid">
          <div className="achievements-visual" aria-live="polite">
            {achievements.map((achievement, index) => {
              const distance = Math.abs(progress - index);
              const opacity = Math.max(0, 1 - distance);
              const direction = index < progress ? -1 : 1;
              return (
                <figure
                  className="achievement-visual-slide"
                  key={achievement.number}
                  aria-hidden={index !== activeIndex}
                  style={{
                    opacity,
                    transform: `translate3d(0, ${direction * Math.min(distance, 1) * 34}px, 0) scale(${1.025 - (1 - Math.min(distance, 1)) * 0.025})`,
                    zIndex: achievements.length - Math.round(distance * 10),
                  }}
                >
                  <img src={achievement.image} alt={achievement.imageAlt} />
                  <figcaption>{achievement.event}</figcaption>
                </figure>
              );
            })}
          </div>

          <div className="achievements-details" aria-live="polite">
            {achievements.map((achievement, index) => {
              const distance = Math.abs(progress - index);
              const opacity = Math.max(0, 1 - distance);
              const direction = index < progress ? -1 : 1;
              return (
                <article
                  className="achievement-detail-slide"
                  key={achievement.number}
                  aria-hidden={index !== activeIndex}
                  style={{
                    opacity,
                    transform: `translate3d(0, ${direction * Math.min(distance, 1) * 26}px, 0)`,
                    zIndex: achievements.length - Math.round(distance * 10),
                  }}
                >
                  <p className="achievement-number">{achievement.number}</p>
                  <p className="achievement-category">{achievement.category}</p>
                  <h2>{achievement.title}</h2>
                  <h3>{achievement.event}</h3>
                  <p className="achievement-description">
                    {achievement.description}
                  </p>
                  <p className="achievement-recognition">
                    <span>RECOGNITION</span>
                    {achievement.title}
                  </p>
                </article>
              );
            })}
          </div>

          <nav className="achievement-timeline" aria-label="Achievement progress">
            <span className="achievement-timeline-line" aria-hidden="true" />
            <span
              className="achievement-timeline-marker"
              aria-hidden="true"
              style={{ top: `calc(${normalizedProgress * 100}% + ${(1 - 2 * normalizedProgress) * timelineInset}px)` }}
            />
            {achievements.map((achievement, index) => (
              <button
                type="button"
                className={`achievement-timeline-step ${index === activeIndex ? "is-active" : ""}`}
                key={achievement.number}
                onClick={() => goToAchievement(index)}
                aria-label={`Go to achievement ${achievement.number}: ${achievement.event}`}
                aria-current={index === activeIndex ? "step" : undefined}
              >
                <span>{achievement.number}</span>
              </button>
            ))}
          </nav>
        </div>
        <p className="achievements-scroll-cue" aria-hidden="true">SCROLL TO EXPLORE <span>↓</span></p>
      </div>
    </section>
  );
}
