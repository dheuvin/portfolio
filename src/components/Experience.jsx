function Experience() {
  const experience = [
    {
      year: "2025 - Present",
      role: "PHP Laravel Developer",
      company: "ABC Technology Pvt. Ltd.",
      description:
        "Developing scalable Laravel applications, REST APIs, admin panels, authentication, payment gateways, and React.js frontend integration.",
    },
    {
      year: "2024 - 2025",
      role: "Web Developer Intern",
      company: "XYZ Infotech",
      description:
        "Worked on WordPress websites, responsive UI development, bug fixing, API integration, and MySQL database management.",
    },
    {
      year: "2023 - 2024",
      role: "Learning & Personal Projects",
      company: "Self Learning",
      description:
        "Built multiple real-world projects using Laravel, React.js, PHP, JavaScript, MySQL, and GitHub while improving full-stack development skills.",
    },
  ];

  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">My Journey</span>
          <h2>Experience</h2>
        </div>

        <div className="timeline">
          {experience.map((item) => (
            <div className="timeline-item" key={`${item.year}-${item.role}`}>
              <div className="timeline-dot"></div>

              <div className="timeline-card">
                <span className="year">{item.year}</span>
                <h3>{item.role}</h3>
                <div className="company">{item.company}</div>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
