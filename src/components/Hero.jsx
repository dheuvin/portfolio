import { FaArrowRight, FaDownload } from "react-icons/fa";
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="eyebrow">Available for full-stack projects</span>

          <h1>
            Dhruvin <span>Bhagat</span>
          </h1>

          <h2>Full Stack Developer</h2>

          <p>
            I build polished Laravel, React, PHP, WordPress, JavaScript, and
            MySQL applications with clean architecture, responsive interfaces,
            and reliable backend foundations.
          </p>

          <div className="hero-buttons">
            <a href="/resume.pdf" className="btn btn-primary" download>
              <FaDownload /> Download Resume
            </a>

            <a href="#projects" className="btn btn-secondary">
              View Projects <FaArrowRight />
            </a>
          </div>

          <div className="hero-stats" aria-label="Portfolio highlights">
            <div>
              <strong>5+</strong>
              <span>Projects</span>
            </div>
            <div>
              <strong>6+</strong>
              <span>Core Skills</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Responsive</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Developer profile visual">
          <div className="profile-card">
            <img src={heroImage} alt="Dhruvin Bhagat portfolio portrait" />
            <div className="profile-badge">  React</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
