
import { GraduationCap, School, BookOpen } from 'lucide-react';

function Education() {
  return (
    <main className="education-page">
      <section className="education-section">

        <div className="section-heading">
          <span className="education-label">MY ACADEMIC BACKGROUND</span>
          <h1>Education.</h1>
          <p>
            The foundation of my learning and technology journey.
          </p>
        </div>

        <div className="education-list">

          <article className="education-card">
            <div className="education-icon">
              <GraduationCap size={30} />
            </div>

            <div className="education-details">
              <span className="education-status">
                CURRENTLY STUDYING
              </span>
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
              <span className="education-status">
                PREVIOUS EDUCATION
              </span>
              <h2>Agoro Sare High School</h2>
              <h3>Secondary Education</h3>
              <p>
                Built the academic foundation and learning discipline
                that continue to support my educational journey.
              </p>
            </div>
          </article>

        </div>

        {/* MY EDUCATION STORY */}
        <div className="education-story">
          <div className="education-story-icon">
            <BookOpen size={28} />
          </div>

          <div className="education-story-content">
            <span>MY STORY</span>
            <h2>My Education Journey</h2>

            <p>
              My education journey has been one of growth, discovery,
              and an increasing passion for learning. It began at
              <strong> Agoro Sare High School</strong>, where I built
              the academic foundation, discipline, and curiosity that
              continue to guide me.
            </p>

            <p>
              As my interests developed, I became drawn to computers
              and the possibilities of technology. This curiosity
              inspired me to pursue a
              <strong> Bachelor of Science in Computer Science at
              Kibabii University</strong>, where I am currently
              expanding my knowledge of programming, computing,
              and software development.
            </p>

            <p>
              Every lesson, challenge, and practical experience is
              helping me grow—not only as a student, but also as an
              aspiring technology professional. I believe education
              is more than earning qualifications; it is about
              developing the knowledge and skills to solve problems,
              create meaningful solutions, and make a positive impact.
            </p>

            <p className="education-story-ending">
              My journey is still unfolding, and I look forward to
              where curiosity, consistency, and continuous learning
              will take me.
            </p>
          </div>
        </div>

        <p className="education-note">
          My education is an ongoing journey of curiosity, discovery,
          and continuous growth.
        </p>

      </section>
    </main>
  );
}

export default Education;
