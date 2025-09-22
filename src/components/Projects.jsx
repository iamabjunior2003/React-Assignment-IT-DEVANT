import React from 'react';

const projectsData = [
  { title: "Portfolio Website", description: "React portfolio showcasing my work", link: "#" },
  { title: "E-commerce App", description: "Full-stack e-commerce application", link: "#" },
  { title: "Blog Platform", description: "CMS for blogging with React & Node.js", link: "#" }
];

const Projects = () => {
  return (
    <section className="section projects">
      <h1>Projects</h1>
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card">
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
