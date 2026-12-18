
"use client";

import { useState } from "react";
import Image from "next/image";

const projects = [
  {
    title: "Personal Portfolio",
    description: "A responsive portfolio website built using Next.js and React.",
    tech: "Next.js, React, CSS",
    link: ""
  },
  {
    title: "Blood Donation & Emergency Donor Finder",
    description: "A web application to  help people quickly find blood donors based on their blood group and location.",
    tech: "HTML, CSS, JavaScript, Node.js, Express.js",
    link: "https://github.com/sujanapoojary-lab/blood-donation.git"
  },
  {
    title: "food-fest-2026",
    description: "A web application for a food festival that allows users to explore different cuisines, view menus, and make reservations.",
    tech: "React, API, CSS",
    link: "https://github.com/sujanapoojary-lab/food-fest-2026.git"
  }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="logo">My Portfolio.</a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          ☰
        </button>

        <div className={`nav-links ${menuOpen ? "show" : ""}`}>
          {["Home", "About", "Skills", "Projects",
            "Education", "Experience", "Achievements", "Contact"
          ].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      <section id="home" className="hero">

        <div className="profile-image">
          <Image
            src="/profile.jpg"
            alt="Sujana Profile Picture"
            width={200}
            height={200}
            priority
          />
        </div>


        <p className="welcome">WELCOME TO MY PORTFOLIO WEBSITE</p>
        <h1>Hello, I'm <span> SUJANA</span></h1>
        <h2> Information Science Student</h2>
        <p>
          I'm passionate about building innovative and impactful projects that combine creativity, functionality, and real-world utility.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn">View Projects</a>
          <a href="/resume.pdf" download className="btn outline">
            My Resume
          </a>
        </div>
      </section>
      

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
 
          I am a B.Tech student pursuing a degree in Information Science and Engineering at Sahyadri College of Engineering and Management.
          I am a motivated student interested in web development.
          I enjoy learning new technologies and creating useful
          applications. My goal is to become a skilled software developer.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>My Skills</h2>
        <div className="skills-grid">
          {["HTML", "CSS", "JavaScript", "React",
            "Next.js", "Python", "Git", "SQL"].map((skill) => (
            <div className="skill-card" key={skill}>{skill}</div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <h2>My Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <small>{project.tech}</small>
              <a href={project.link} target="_blank"
                 rel="noopener noreferrer">
                View Project →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="section">
        <h2>Education</h2>
        <div className="info-card">
          <h3>Bachelor of Engineering</h3>
          <p>Sahyadri College Of Engineering And Management,Adyar,Mangalore</p>
          <p>Year: 2025 - 2029</p>
        </div>
      </section>

      <section id="experience" className="section">
        <h2>Experience</h2>
        <div className="info-card">
          <h3>Second year student </h3>
          <p>  I am currently developing my technical skills
  through academic projects and practical learning.</p>
        </div>
      </section>

      <section id="achievements" className="section">
        <h2>Achievements</h2>
        <div className="info-card">
          <p>• Have certificates on programming languages from CodeChef.</p>
          <p>• Have Certification on  research paper Entitled Microbaial Biorefinery.</p>
        
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <p>Email: sujanapoojary108@gmail.com</p>
        <p>LinkedIn: linkedin.com/in/sujana01</p>
        <p>GitHub: https://github.com/sujanapoojary-lab</p>
        <a className="btn" href="mailto:sujanapoojary108@gmail.com">
          Send Email
        </a>
      </section>

      <footer>
        <p>© 2026 Sujana Poojary. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
