import React from "react";
import "./Projects.css";

function Projects() {
    return (
        <div className="projects-container">
            <h1 className="main-heading">My Projects</h1>

            <div className="project-box">
                <h2>Fashion E-Commerce Website</h2>
                <p>
                    A multi-page React e-commerce site with product categories, offers, and smooth navigation.
                </p>
            </div>

            <div className="project-box">
                <h2>Portfolio Website</h2>
                <p>
                    A professional React portfolio showcasing my skills, projects, and contact details.
                </p>
            </div>

            {/* 👇 Add your new project here */}
            <div className="project-box">
                <h2>Blog Website</h2>
                <p>
                    A dynamic React blog platform with post creation, editing, and responsive design.
                </p>
            </div>
        </div>
    );
}

export default Projects;
