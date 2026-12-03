
import { GraduationCap, School, BookOpen } from 'lucide-react';

function Education() {
  return (
    <main className="education-page">
      <section className="education-section">
        <div className="section-heading">
          <span>MY ACADEMIC BACKGROUND</span>
          <h1>Education.</h1>
          <p>The foundation of my learning and technology journey.</p>
        </div>

        <div className="education-list">
          <article className="education-card">
            <div className="education-icon">
              <GraduationCap size={30} />
            </div>

            <div className="education-details">
              <span className="education-status">CURRENTLY STUDYING</span>
              <h2>Kibabii University</h2>
              <h3>Bachelor of Science in Computer Science</h3>
              <p>
                Developing knowledge in computing, programming,
                software development, and technology-driven solutions.
              </p>
            </div>
          </article>

          <article className="education-card">
            <div className="education-icon">
              <School size={30} />
            </div>

            <div className="education-details">
              <span className="education-status">PREVIOUS EDUCATION</span>
              <h2>Agoro Sare High School</h2>
              <h3>Secondary Education</h3>
              <p>
                Built the academic foundation and learning discipline
                that continue to support my educational journey.
              </p>
            </div>
          </article>
        </div>

        <div className="education-note">
          <BookOpen size={22} />
          <p>
            My education is an ongoing journey of curiosity,
            discovery, and continuous growth.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Education;
