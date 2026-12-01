import { useEffect, useRef, useState } from "react";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "leadership", label: "Leadership" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "awards", label: "Awards" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const linksRef = useRef(null);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    let frameId = 0;

    const updateScrollState = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0);

        const currentSection = sections
          .map(({ id }) => document.getElementById(id))
          .filter((section) => section && section.getBoundingClientRect().top <= window.innerHeight * 0.5)
          .pop();

        if (currentSection) setActiveSection(currentSection.id);
        setScrolled(window.scrollY > 12);
        const activeLink = linksRef.current?.querySelector(`[href="#${currentSection?.id || "home"}"]`);
        if (activeLink && linksRef.current) {
          setIndicator({ left: activeLink.offsetLeft, width: activeLink.offsetWidth, ready: true });
        }
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <nav
      className={`navbar${menuOpen ? " navbar-menu-open" : ""}${scrolled ? " navbar-scrolled" : ""}`}
      aria-label="Primary"
      style={{ "--scroll-progress": scrollProgress }}
    >
      <a href="#home" className="navbar-logo" aria-label="Logarakshika home" onClick={() => setMenuOpen(false)}>
        <span className="navbar-monogram">LA</span>
        <span className="navbar-name">Logarakshika A</span>
      </a>

      <div className="navbar-links" id="primary-navigation" ref={linksRef}>
        <span className="navbar-active-pill" aria-hidden="true" style={{ left: indicator.left, width: indicator.width, opacity: indicator.ready ? 1 : 0 }} />
        {sections.map(({ id, label }) => (
          <a
            href={`#${id}`}
            key={id}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </div>

      <a
        href="https://github.com/logarakshika"
        target="_blank"
        rel="noopener noreferrer"
        className="navbar-github"
        aria-label="GitHub profile, opens in a new tab"
      >
        <span>GitHub</span><span className="navbar-github-arrow" aria-hidden="true">↗</span>
      </a>

      <button
        type="button"
        className="navbar-menu-toggle"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span className="navbar-menu-icon" />
      </button>
    </nav>
  );
}

export default Navbar;
