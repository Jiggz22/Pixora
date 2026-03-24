import "./Images.css";
import { Link } from "react-router-dom";
import heroImage from "../assets/images/Home1.png";

function Images() {
  return (
    <section className="image-section">
      <div className="container image-layout">
        {/* LEFT CONTENT */}
        <div className="image-content">
          <span className="badge">UI/UX Designer</span>

          <h1>
            Turning ideas into
            <br />
            <span>meaningful digital</span> products
          </h1>

          <p className="hero-description">
            I help startups and brands design intuitive, user-centric experiences.
            From research and wireframes to polished interfaces, I focus on
            solving real problems with thoughtful design.
          </p>

          <div className="hero-actions">
                         <Link to="/Projects" className="btn primary">
          View Projects
          </Link>
             <Link to="/Contact" className="btn secondary">
            Get in Touch
          </Link>
          </div>

          <p className="hero-note">
            Available for freelance & full-time opportunities
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="image-visual">
          <img src={heroImage} alt="UI UX Designer working illustration" />
        </div>
      </div>
    </section>
  );
}

export default Images;
