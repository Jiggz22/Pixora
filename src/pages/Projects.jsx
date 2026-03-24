import "./Project.css";
import { Link } from "react-router-dom";

import pixoraImg from "../assets/images/Portfolio.png";
import dashboardImg from "../assets/images/Dashboard.png";
import mobileImg from "../assets/images/MobileUx.png";

const projects = [
  {
    title: "Pixora Portfolio",
    desc: "A personal UI/UX portfolio showcasing case studies, design process, and visual systems.",
    tag: "Portfolio · UI/UX",
    image: pixoraImg,
    link: "/case-study/pixora",
  },
  {
    title: "SaaS Dashboard Redesign",
    desc: "Improving usability, information hierarchy, and visual clarity for a complex SaaS dashboard.",
    tag: "Web App · UX",
    image: dashboardImg,
    link: "/case-study/saas",
  },
  {
    title: "Mobile App Experience",
    desc: "End-to-end mobile app UX including research, wireframes, prototyping, and UI design.",
    tag: "Mobile · UX/UI",
    image: mobileImg,
    link: "/case-study/mobile",
  },
];

const Projects = () => {
  return (
    <section className="projects-page">
      <div className="container">

        {/* HEADER */}
        <header className="projects-header">
          <h1>Projects</h1>
          <p>
            A selection of UI/UX projects that demonstrate my design thinking,
            problem-solving approach, and attention to visual clarity.
          </p>
        </header>

        {/* PROJECT GRID */}
        <section className="projects-list">
          {projects.map((project, index) => (
            <article className="project-card" key={index}>
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />

              <span className="project-tag">{project.tag}</span>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>

              <Link to={project.link} className="project-link">
                View Case Study →
              </Link>
            </article>
          ))}
        </section>

        {/* DESIGN PROCESS */}
        <section className="projects-block">
          <h2>My Design Process</h2>

          <div className="process-steps">
            <div className="step">Research & Problem Definition</div>
            <div className="step">User Flows & Wireframing</div>
            <div className="step">UI Design & Design Systems</div>
            <div className="step">Testing & Iteration</div>
          </div>
        </section>

        {/* TOOLS */}
        <section className="projects-block">
          <h2>Tools & Skills</h2>

          <div className="tools-list">
            <span>Figma</span>
            <span>Wireframing</span>
            <span>Prototyping</span>
            <span>User Research</span>
            <span>Design Systems</span>
            <span>Usability Testing</span>
          </div>
        </section>

        {/* CTA */}
        <section className="projects-cta">
          <h2>Let’s work together</h2>
          <p>
            Have a project in mind or want to collaborate?
            I’m always open to meaningful design conversations.
          </p>
          <Link to="/contact">Contact Me</Link>
        </section>

      </div>
    </section>
  );
};

export default Projects;
