
import {
  ArrowDown,
  ArrowUpRight,
  Coffee,
  Camera
} from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero" id="home">

      {/* Hero Introduction */}
      <div className="hero-content">

        <div className="availability">
          <span className="status-dot"></span>
          OPEN TO TECHNOLOGY OPPORTUNITIES
        </div>

        <p className="hero-location">
          HELLO, I'M BASED IN KISUMU, KENYA.
        </p>

        <h1>
          Cliff <span>Owino</span>
          <span className="green">.</span>
        </h1>

        <h3>
          Computer Science Student
          <br />
          Developer | AI & Technology Enthusiast
        </h3>

        <p className="hero-description">
          I build digital experiences and explore
          technology-driven solutions that make
          a difference.
        </p>

        {/* Glass Action Buttons */}
        <div className="hero-buttons">

          <a href="#projects" className="primary-btn">
            View My Projects
            <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
            <ArrowUpRight size={18} />
          </a>

        </div>

        {/* Additional Links */}
        <div className="hero-bottom">

          <a
            href="/cv.pdf"
            download="Cliff-Owino-CV.pdf"
            className="cv-link"
          >
            Download CV
            <ArrowDown size={16} />
          </a>

          <a href="#contact" className="contact-link">
            Let's connect
            <ArrowUpRight size={16} />
          </a>

        </div>

      </div>

      {/* Glass Profile Image */}
      <div className="hero-image">

        <div className="profile-glass">

          <div className="profile-glow"></div>

          <div className="profile-ring">

            <img
              src="/cliff-owino.jpg"
              alt="Cliff Owino"
              className="profile-photo"
            />

          </div>

          {/* Floating Glass Card */}
          <div className="profile-floating-card">

            <Camera size={22} />

            <div>
              <strong>Creative Vision</strong>
              <span>Photography & Technology</span>
            </div>

          </div>

        </div>

        <div className="image-caption">
          <span>KISUMU, KENYA</span>
          <span>BUILDING THE FUTURE</span>
        </div>

      </div>

    </section>
  );
}
