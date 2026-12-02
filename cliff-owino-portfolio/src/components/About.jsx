
import {
  ArrowUpRight,
  GraduationCap,
  Code2,
  MapPin
} from 'lucide-react';

export default function About() {
  return (
    <section className="about section-padding" id="about">

      {/* Section Introduction */}
      <div className="section-label">
        01 — ABOUT ME
      </div>

      <div className="about-grid">

        {/* About Heading */}
        <div className="about-heading">
          <h2>
            Curiosity into
            <span> capability.</span>
          </h2>

          <p className="about-intro">
            Technology is more than writing code.
            It's about turning ideas into solutions
            that make a difference.
          </p>
        </div>

        {/* About Description */}
        <div className="about-content">

          <p>
            I'm <strong>Cliff Owino</strong>, a Computer Science
            student at Kibabii University and a technology
            enthusiast passionate about artificial intelligence,
            software development, and digital innovation.
          </p>

          <p>
            I am developing my skills in Python, JavaScript,
            HTML, CSS, Git, data annotation, and AI data
            technologies. I currently describe my coding
            experience as intermediate.
          </p>

          <p>
            Beyond technology, I am interested in community
            development and youth empowerment through my
            involvement with Jijenge Centre for Social
            Development. This has exposed me to digital
            safety, youth participation, education, mental
            wellness, environmental action, and community
            engagement.
          </p>

          <p>
            My long-term goal is to become a skilled
            technology and AI professional who uses
            innovation to solve real-world problems,
            create opportunities for young people,
            and contribute to positive change.
          </p>

          <a href="#contact" className="text-link">
            Let's connect
            <ArrowUpRight size={17} />
          </a>

        </div>
      </div>

      {/* Personal Information Cards */}
      <div className="about-stats">

        <div className="stat-card">
          <GraduationCap size={25} />

          <span>EDUCATION</span>

          <h3>BSc Computer Science</h3>

          <p>Kibabii University</p>
        </div>

        <div className="stat-card">
          <Code2 size={25} />

          <span>CODING LEVEL</span>

          <h3>Intermediate</h3>

          <p>Self-described experience</p>
        </div>

        <div className="stat-card">
          <MapPin size={25} />

          <span>LOCATION</span>

          <h3>Kisumu, Kenya</h3>

          <p>Based in Kenya</p>
        </div>

      </div>

    </section>
  );
}
