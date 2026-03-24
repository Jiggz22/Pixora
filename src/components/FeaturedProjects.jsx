import "./FeaturedProjects.css";

function FeaturedProjects() {
  return (
    <section className="featured-projects">
      <h2>Featured Case Studies</h2>
      <p className="section-subtitle">
        A glimpse into how I approach real-world design problems
      </p>

      <div className="projects-grid">
        <div className="project-card violet">
          <h3>Food Delivery App</h3>
          <p>
            Improved checkout experience by simplifying user flow
            and reducing friction points.
          </p>
          <span>Mobile UX</span>
        </div>

        <div className="project-card cyan">
          <h3>Portfolio Website</h3>
          <p>
            Designed a clean, user-focused portfolio highlighting
            content hierarchy and usability.
          </p>
          <span>Web UI</span>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;
