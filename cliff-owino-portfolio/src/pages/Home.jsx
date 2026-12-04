
import { ArrowDown, ArrowUpRight, GraduationCap, BookOpen } from 'lucide-react';

function Home() {
  return (
    <main className="home-page">
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-intro">
            <span>COMPUTER SCIENCE STUDENT</span>
            <span>KISUMU, KENYA</span>
          </div>

          <h1>Cliff Owino.</h1>

          <h2>Exploring Technology. Learning, Building & Growing.</h2>

          <p>
            I am a Bachelor of Science in Computer Science student at
            Kibabii University. I am passionate about understanding
            technology, developing practical solutions, and using what
            I learn to solve real-world problems.
          </p>

          <div className="hero-cards">
            <div className="hero-card">
              <GraduationCap size={24} />
              <div>
                <strong>Kibabii University</strong>
                <span>BSc Computer Science</span>
              </div>
            </div>

            <div className="hero-card">
              <BookOpen size={24} />
              <div>
                <strong>My Learning Journey</strong>
                <span>Knowledge, Skills & Discovery</span>
              </div>
            </div>
          </div>

          <div className="hero-actions">
            <a href="/education" className="btn-primary">
              My Education <ArrowUpRight size={18} />
            </a>

            <a href="/projects" className="btn-secondary">
              Explore My Work <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="hero-bottom">
            <span>Explore What I Learn</span>
            <span>Get in Touch</span>
            <ArrowDown size={18} />
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img
            src="/cliff-owino-bw.jpg"
            alt="Cliff Owino"
            className="hero-image"
          />

          <div className="floating-card">
            <strong>Learning & Growing</strong>
            <span>Computer Science Journey</span>
          </div>

          <span className="image-caption">KISUMU, KENYA</span>
        </div>
      </section>
    </main>
  );
}

export default Home;
