import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio website showcasing my skills and projects using React and CSS.",
  },
  {
    title: "URL Shortener",
    description: "Developed a scalable backend system using Node.js and Express.js to support a custom URL shortening service , enabling efficient short link generation and streamlined request handling.",
  },
  {
    title: "AI powered code reviewer",
    description: "Developed a full-stack web application that integrates both OpenAI and Gemini APIs to perform advanced source code analysis and deliver intelligent, real-time improvement suggestions.",
  },
  {
    title: "Airbnb",
    description: "Developed a full-stack web application that replicates key features of Airbnb, including user authentication, property listings with images, booking management, and user reviews..",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-heading">Projects</h2>
      <div className="projects-container">
        {projects.map((project, idx) => (
          <div className="project-card" key={idx}>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
