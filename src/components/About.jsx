function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">About Me</span>
          <h2>Developer focused on clean products and solid systems.</h2>
        </div>

        <div className="about-content-layout">
          <div className="about-text glass-panel">
            <h3>
              Hi, I'm <span>Dhruvin Bhagat</span>
            </h3>

            <p>
              I'm a Full Stack Developer specializing in scalable web
              applications with Laravel, React.js, PHP, WordPress, JavaScript,
              and MySQL.
            </p>

            <p>
              I care about practical architecture, fast interfaces, secure
              backend flows, and maintainable code that can grow beyond the
              first launch.
            </p>

            <a
              href="/resume.pdf"
              className="btn btn-primary"
              download
              aria-label="Download Dhruvin Bhagat's Resume"
            >
              Download Resume
            </a>
          </div>

          <div className="about-cards">
            <div className="info-card">
              <h4>Experience</h4>
              <p>Fresher / Junior</p>
            </div>
            <div className="info-card">
              <h4>Projects</h4>
              <p>5+ Built</p>
            </div>
            <div className="info-card">
              <h4>Core Stack</h4>
              <p>Laravel & React</p>
            </div>
            <div className="info-card">
              <h4>Location</h4>
              <p>Ahmedabad, IN</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
