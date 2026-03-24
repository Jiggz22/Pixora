import "./About.css";

// IMAGE IMPORTS
import designImg from "../assets/images/Design.png";
import focusImg from "../assets/images/Focus.png";
import toolsImg from "../assets/images/Tools.png";

const About = () => {
  return (
    <section className="about-page">
      <div className="container">

        {/* INTRO */}
        <header className="about-intro">
          <h1 className="about-title">About Me</h1>
          <p className="about-text">
            I’m a UI/UX designer passionate about creating intuitive,
            accessible, and visually engaging digital experiences.
            My approach combines research, strategy, and thoughtful design
            to solve real user problems.
          </p>
        </header>

        {/* HIGHLIGHTS */}
        <section className="about-highlights">
          <div>
            <h2>1+</h2>
            <span>Years Experience</span>
          </div>
          <div>
            <h2>10+</h2>
            <span>Design Projects</span>
          </div>
          <div>
            <h2>5+</h2>
            <span>Case Studies</span>
          </div>
        </section>

        {/* CORE SKILLS */}
        <section className="about-grid">

          <div className="about-card">
            <img src={designImg} alt="Design thinking illustration" />
            <h3>Design Thinking</h3>
            <p>
              I follow a human-centered design process involving user research,
              problem definition, wireframing, and usability testing to ensure
              meaningful solutions.
            </p>
          </div>

          <div className="about-card">
            <img src={focusImg} alt="Design focus illustration" />
            <h3>My Focus</h3>
            <p>
              Creating clean UI systems, improving user flows, accessibility,
              and building scalable design solutions for modern products.
            </p>
          </div>

          <div className="about-card">
            <img src={toolsImg} alt="Design tools illustration" />
            <h3>Tools</h3>
            <p>
              Figma, FigJam, Adobe XD, Wireframing, Prototyping,
              Design Systems, React, CSS.
            </p>
          </div>

        </section>

        {/* JOURNEY */}
        <section className="about-journey">
          <h2>My Journey</h2>
          <p>
            I started my journey exploring design fundamentals and gradually
            moved into UI/UX by working on real-world projects and internships.
            Each project strengthened my understanding of user behavior,
            design systems, and collaboration with developers.
          </p>
        </section>

        {/* CTA */}
        <section className="about-cta">
          <h2>Let’s create something meaningful</h2>
          <p>
            I’m always open to internships, collaborations, and new
            design challenges.
          </p>
          <a href="/contact">Get in Touch</a>
        </section>

      </div>
    </section>
  );
};

export default About;
