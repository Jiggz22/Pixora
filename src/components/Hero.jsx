import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <span className="badge">UI/UX Designer</span>

        <h1>
          Designing <span>digital</span> experiences <br />
          that users love
        </h1>

        <p className="hero-description">
          I design clean, intuitive interfaces by understanding users,
          simplifying complex problems, and crafting thoughtful solutions.
        </p>

        <div className="hero-actions">
          <Link to="/Contact" className="btn secondary">
            Contact Me
          </Link>
        </div>

        <p className="hero-note">
          ✨ Currently open to internships & collaborative projects
        </p>

      </div>
    </section>
  );
}

export default Hero;
