import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",
      description:
        "A complete online shopping platform with authentication, cart, orders, and secure payment integration.",
      tech: ["Laravel", "Bootstrap", "MySQL"],
      github: "https://github.com/dheuvin/ecommerce-project",
      live: "#",
    },
    {
      title: "Aptitude Management System",
      description:
        "A school management system with student records, attendance, exams, fees, and admin dashboard.",
      tech: ["Laravel", "Bootstrap", "MySQL"],
      github: "https://github.com/dheuvin/aptitude",
      live: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "A modern responsive portfolio showcasing skills, projects, experience, and contact information.",
      tech: ["React.js", "CSS", "JavaScript"],
      github: "#",
      live: "#",
    },
  ];

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">My Work</span>
          <h2>Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={project.title}>
              <div className="project-image">
                <span>0{index + 1}</span>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tech-stack">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <div className="project-buttons">
                  <a
                    href={project.live}
                    className="live-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>

                  <a
                    href={project.github}
                    className="github-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
