export default function BionotePair({ onBack }) {
  return (
    <div className="bionote-wrapper">
      <button
        onClick={onBack}
        className="back-btn px-4 py-2 bg-gray-300 rounded mb-4"
      >
        ← Back
      </button>

      <div className="bionote-container">
        <img src="/profile2.jpg" alt="Profile" className="profile-pic" />
        <div className="bionote-content">
          <h1 className="name">Kharen Revillas</h1>

          <p className="bio">
            I am a BSIT student passionate about technology and system development.
          </p>

          <div className="section skills-section">
            <h2 className="section-title">Skills</h2>
            <div className="skills-list">
              {["HTML", "CSS", "JavaScript", "React", "Database", "Networking"].map(
                (skill) => (
                  <span key={skill} className="skill">{skill}</span>
                )
              )}
            </div>
          </div>

          <div className="section interests-section">
            <h2 className="section-title">Interests</h2>
            <p>System Development, UI/UX, IT Support, Networking.</p>
          </div>

          <div className="section education-section">
            <h2 className="section-title">Education</h2>
            <p>Bachelor of Science in Information Technology (BSIT-3A PYTHON)</p>
          </div>

          <div className="section projects-section">
            <h2 className="section-title">Featured Projects</h2>
            <div className="projects-list">
              {[
                "POS System",
                "E-Commerce Prototype",
                "Student Information System",
              ].map((project) => (
                <span key={project} className="project-card">{project}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
