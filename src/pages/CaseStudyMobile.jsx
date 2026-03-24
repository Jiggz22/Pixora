import "./caseStudy.css";

function CaseStudyMobile() {
  return (
    <div className="case-page">

      <div className="case-hero">
        <h1>Mobile App Experience</h1>
        <p>
          End-to-end mobile app UX covering research,
          wireframes, prototyping, and UI design.
        </p>

        <div className="case-tags">
          <span>Mobile UX</span>
          <span>UI Design</span>
          <span>Prototyping</span>
        </div>
      </div>

      <div className="case-section">
        <h2>Research & Insights</h2>
        <p>
          Understanding user needs, pain points, and mobile interaction patterns
          was critical to shaping the experience.
        </p>
      </div>

      <div className="case-section">
        <h2>Design Outcome</h2>
        <p>
          A clean, intuitive interface optimized for mobile usability
          and accessibility.
        </p>
      </div>

      

      <a href="/Projects" className="back-link">← Back to Projects</a>
    </div>
  );
}

export default CaseStudyMobile;
