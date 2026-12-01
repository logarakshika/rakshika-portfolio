import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <section className="about-section" id="about">
      <ScrollReveal>
        <div className="about-container">

          {/* HEADER */}
          <div className="about-top section-header">
            <p className="about-label section-label">
              01 — ABOUT ME
            </p>

            <p className="about-side-text section-side">
              What shapes
              <br />
              my perspective.
            </p>
          </div>

          {/* MAIN TITLE */}
          <div className="about-title">
            <h2 className="section-title">
              Curiosity,
              <br />
              <span>made useful.</span>
            </h2>
          </div>

          {/* CONTENT */}
          <div className="about-grid">

            <div className="about-description">

              <p className="about-large-text">
                I'm <strong>Logarakshika A</strong>, a Computer Science and Business Systems student interested in business analysis, data and technology-driven solutions.
              </p>

              <p>
                I work across Python, SQL, web development and applied machine learning, with a focus on understanding problems and building practical solutions.
              </p>

              <p>
                I'm also the Co-Founder &amp; Chief Technology Officer of Skill2Career, where I lead technology and website development. I personally designed and developed the Skill2Career website, shaping its digital experience from the ground up.
              </p>

            </div>

            {/* FACTS */}
            <div className="about-facts">

              <div
                className="about-fact scroll-card"
                style={{ transitionDelay: "100ms" }}
              >
                <span>01</span>

                <div>
                  <small>EDUCATION</small>

                  <h3>
                    B.Tech
                  </h3>

                  <p>
                    Computer Science &
                    <br />
                    Business Systems
                  </p>
                </div>
              </div>

              <div
                className="about-fact scroll-card"
                style={{ transitionDelay: "200ms" }}
              >
                <span>02</span>

                <div>
                  <small>FOCUS</small>

                  <h3>
                    Business Analysis
                  </h3>

                  <p>
                    Data Analytics &
                    <br />
                    Technology
                  </p>
                </div>
              </div>

              <div
                className="about-fact scroll-card"
                style={{ transitionDelay: "300ms" }}
              >
                <span>03</span>

                <div>
                  <small>LEADERSHIP</small>

                  <h3>
                    Co-Founder &amp; CTO
                  </h3>

                  <p>
                    Skill2Career
                  </p>
                </div>
              </div>

              <div
                className="about-fact scroll-card"
                style={{ transitionDelay: "400ms" }}
              >
                <span>04</span>
                <div>
                  <small>LOCATION</small>
                  <h3>Chennai</h3>
                  <p>India</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </ScrollReveal>
    </section>
  );
}
