import "./caseStudy.css";

function CaseStudyPixora() {
  return (
    <div className="case-page">

      <div className="case-hero">
        <h1>Pixora Portfolio</h1>
        <p>
          Designing a personal UI/UX portfolio to clearly communicate design thinking,
          case studies, and visual clarity.
        </p>

        <div className="case-tags">
          <span>UI/UX</span>
          <span>Portfolio</span>
          <span>Web Design</span>
        </div>
      </div>

      <div className="case-section">
        <h2>Project Overview</h2>
        <p>
          Pixora is a UI/UX designer portfolio focused on storytelling,
          minimal aesthetics, and recruiter-friendly presentation.
        </p>
      </div>

      <div className="case-section">
        <h2>The Problem</h2>
        <p>
          Many portfolios look visually appealing but fail to explain the design
          process and problem-solving approach behind the screens.
        </p>
      </div>

      <div className="case-section">
        <h2>Design Process</h2>
        <ul>
          <li>User research & inspiration</li>
          <li>Wireframing structure</li>
          <li>Visual identity design</li>
          <li>Component-based UI design</li>
        </ul>
      </div>

      

      <a href="/Projects" className="back-link">← Back to Projects</a>
    </div>
  );
}

export default CaseStudyPixora;
