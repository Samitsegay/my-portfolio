import React from "react";
import "./Projects.css";

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>

      <div className="projects-grid">

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>Personal portfolio built with React and CSS.</p>
        </div>

        <div className="project-card">
          <h3>Task Manager</h3>
          <p>Web app for managing daily tasks using JavaScript.</p>
        </div>

        <div className="project-card">
          <h3>Login System</h3>
          <p>Authentication system with frontend & backend.</p>
        </div>

      </div>
    </section>
  );
}

export default Projects;
