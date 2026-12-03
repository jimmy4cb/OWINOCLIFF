
import { ArrowUpRight, Camera, Code, Lightbulb, Users } from 'lucide-react';

function About() {
  return (
    <main className="about-page">
      <section className="about-section">
        <div className="section-heading">
          <span>GET TO KNOW ME</span>
          <h1>About Me.</h1>
          <p>A little about who I am, what I do, and what inspires me.</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h2>Learning, Creating & Making an Impact.</h2>

            <p>
              My name is Cliff Owino, a Bachelor of Science in Computer
              Science student at Kibabii University, based in Kisumu, Kenya.
            </p>

            <p>
              I enjoy exploring technology, understanding how digital
              systems work, and developing practical solutions to
              real-world challenges. I believe in continuous learning,
              creativity, and using technology to make a positive difference.
            </p>

            <p>
              Beyond programming, I am interested in photography,
              visual storytelling, artificial intelligence, and
              community development.
            </p>

            <a href="/contact" className="btn-primary">
              Let's Connect <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="about-interests">
            <div className="about-card">
              <Code size={26} />
              <h3>Technology</h3>
              <p>Exploring programming, software development, and digital solutions.</p>
            </div>

            <div className="about-card">
              <Camera size={26} />
              <h3>Photography</h3>
              <p>Capturing moments and telling stories through images.</p>
            </div>

            <div className="about-card">
              <Lightbulb size={26} />
              <h3>Innovation</h3>
              <p>Learning about AI and exploring creative ideas.</p>
            </div>

            <div className="about-card">
              <Users size={26} />
              <h3>Community</h3>
              <p>Interested in youth participation and positive community impact.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
