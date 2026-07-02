function Skills() {
  const skills = [
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "JavaScript", level: 88 },
    // { name: "React.js", level: 85 },
    { name: "PHP", level: 90 },
    { name: "Laravel", level: 92 },
    { name: "MySQL", level: 88 },
    { name: "Bootstrap", level: 90 },
    { name: "WordPress", level: 85 },
    { name: "Git & GitHub", level: 80 },
  ];

  return (
    <section className="skills-section section" id="skills">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">My Skills</span>
          <h2>Technical Skills</h2>
          <p>
            Here are the technologies and tools I use to build modern,
            responsive, and high-performance web applications.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <div className="skill-top">
                <h3>{skill.name}</h3>
                <span>{skill.level}%</span>
              </div>

              <div className="progress">
                <div
                  className="progress-bar"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
