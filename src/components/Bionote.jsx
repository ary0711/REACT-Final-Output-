export default function Bionote({ onBack }) {
  return (
    <div className="bionote-wrapper">
      <button
        onClick={onBack}
        className="back-btn px-4 py-2 bg-gray-300 rounded mb-4"
      >
        ← Back
      </button>

      <div className="bionote-container">
        <img src="/profile.jpg" alt="Profile" className="profile-pic" />
        <div className="bionote-content">
          <h1 className="name">Mary Rose E. Pogoy</h1>

          <p className="bio">
            I am a BSIT student dedicated to building intuitive and impactful systems.
          </p>

          <div className="section skills-section">
            <h2 className="section-title">Skills</h2>
            <div className="skills-list">
              {["HTML", "CSS", "JavaScript", "React", "MySQL", "C# ASP.NET"].map(
                (skill) => (
                  <span key={skill} className="skill">{skill}</span>
                )
              )}
            </div>
          </div>

          <div className="section interests-section">
            <h2 className="section-title">Interests</h2>
            <p>Web Development, UI/UX Design, System Development, Database Management.</p>
          </div>

          <div className="section education-section">
            <h2 className="section-title">Education</h2>
            <p>Bachelor of Science in Information Technology (BSIT-3A PYTHON)</p>
          </div>

          <div className="section projects-section">
            <h2 className="section-title">Featured Projects</h2>
            <div className="projects-list">
              {[
                "Payroll Management System(PaySync)",
                "POS System for JMC Restaurant",
                "ClassMate Tracker",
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
