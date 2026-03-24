import "./caseStudy.css";

function CaseStudySaaS() {
  return (
    <div className="case-page">

      <div className="case-hero">
        <h1>SaaS Dashboard Redesign</h1>
        <p>
          Improving usability, information hierarchy, and clarity
          for a complex SaaS analytics dashboard.
        </p>

        <div className="case-tags">
          <span>UX</span>
          <span>SaaS</span>
          <span>Dashboard</span>
        </div>
      </div>

      <div className="case-section">
        <h2>The Challenge</h2>
        <p>
          Users struggled to find key metrics due to cluttered layouts
          and inconsistent visual hierarchy.
        </p>
      </div>

      <div className="case-section">
        <h2>Solution</h2>
        <p>
          A simplified layout with clear visual prioritization,
          modular components, and improved data readability.
        </p>
      </div>

      

      <a href="/Projects" className="back-link">← Back to Projects</a>
    </div>
  );
}

export default CaseStudySaaS;
