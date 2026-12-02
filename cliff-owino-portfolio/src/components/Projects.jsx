
import { ArrowUpRight } from 'lucide-react';

// Portfolio projects
const projects = [
  {
    number: '01',
    title: 'Lakeside Adventures',
    category: 'TOURISM · WEB DEVELOPMENT',
    description:
      'A tourism-focused digital platform designed to showcase destinations, experiences, and adventures around the lakeside region.',
    status: 'Ongoing',
    type: 'FEATURED',
    image:
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900'
  },
  {
    number: '02',
    title: 'MaeLowo Foods',
    category: 'BUSINESS · E-COMMERCE',
    description:
      'An e-commerce platform for a food business featuring product management, shopping cart, checkout, orders, and inventory management.',
    status: 'Ongoing',
    type: 'FEATURED',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=900'
  },
  {
    number: '03',
    title: 'School Billing System',
    category: 'EDUCATION TECHNOLOGY',
    description:
      'A school fees management portal with an Express API, PostgreSQL database, and role-specific Admin, Bursar, and Parent workflows.',
    status: 'Ongoing',
    type: 'SOFTWARE',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900'
  },
  {
    number: '04',
    title: 'AI & Data Annotation',
    category: 'ARTIFICIAL INTELLIGENCE · DATA',
    description:
      'Developing practical skills in image annotation, data preparation, data cleaning, and validation using modern data platforms.',
    status: 'Learning',
    type: 'AI & DATA',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900'
  },
  {
    number: '05',
    title: 'Kisumu Traffic Escape Routes',
    category: 'GIS · SMART MOBILITY',
    description:
      'An ongoing concept exploring GIS and digital mapping to support route awareness and smarter mobility in Kisumu.',
    status: 'Ongoing',
    type: 'CONCEPT',
    image:
      'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900'
  },
  {
    number: '06',
    title: 'Kisumu Second-Hand Market',
    category: 'E-COMMERCE · MARKETPLACE',
    description:
      'An online marketplace concept connecting buyers and sellers of second-hand products within Kisumu.',
    status: 'Ongoing',
    type: 'CONCEPT',
    image:
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=900'
  },
  {
    number: '07',
    title: 'Capture 1 Motion',
    category: 'PHOTOGRAPHY · MOTION',
    description:
      'A creative brand focused on event photography, portraits, motion content, documentary work, and visual storytelling.',
    status: 'Active',
    type: 'CREATIVE',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900'
  },
  {
    number: '08',
    title: 'Cliff Owino Portfolio',
    category: 'PERSONAL WEBSITE · WEB DEVELOPMENT',
    description:
      'This portfolio website, built with React to present my technical journey, creative work, projects, and professional interests.',
    status: 'Live',
    type: 'LIVE PROJECT',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900'
  }
];

export default function Projects() {
  return (
    <section className="projects section-padding" id="projects">

      {/* Section Introduction */}
      <div className="section-label">
        03 — PORTFOLIO
      </div>

      <div className="section-heading projects-heading">

        <div>
          <h2>
            Featured <span>projects.</span>
          </h2>

          <p>
            Real builds, learning projects, and ideas
            I'm developing into practical solutions.
          </p>
        </div>

        <span className="project-count">
          {String(projects.length).padStart(2, '0')} PROJECTS
        </span>

      </div>

      {/* Projects Grid */}
      <div className="projects-grid">

        {projects.map((project) => (

          <article
            className="project-card"
            key={project.number}
          >

            <div className="project-image">

              <img
                src={project.image}
                alt={`Illustrative preview for ${project.title}`}
                loading="lazy"
              />

              <span className="project-number">
                {project.number}
              </span>

              <span className="project-type">
                {project.type}
              </span>

            </div>

            <div className="project-details">

              <div className="project-meta">

                <span>{project.category}</span>

                <span className="project-status">
                  {project.status}
                </span>

              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-footer">

                <span>PROJECT OVERVIEW</span>

                <ArrowUpRight size={19} />

              </div>

            </div>

          </article>

        ))}

      </div>

      {/* Project Disclaimer */}
      <p className="project-disclaimer">
        Project visuals are illustrative previews, not actual
        product screenshots. Project descriptions reflect
        development and learning status.
      </p>

    </section>
  );
}
