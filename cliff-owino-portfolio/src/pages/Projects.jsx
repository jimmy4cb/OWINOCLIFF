
import {
  Code2,
  ShoppingBag,
  Map,
  Camera,
  GraduationCap,
  Globe,
  Database,
  ArrowUpRight
} from 'lucide-react';

const projects = [
  {
    icon: Globe,
    title: 'Lakeside Adventures',
    category: 'Web Development',
    description: 'A project exploring digital experiences for tourism and adventure activities.'
  },
  {
    icon: ShoppingBag,
    title: 'MaeLowo Foods',
    category: 'E-commerce',
    description: 'A food e-commerce website project focused on products, shopping, orders, and inventory.'
  },
  {
    icon: GraduationCap,
    title: 'School Billing System',
    category: 'Software Development',
    description: 'A school fees management project exploring Express APIs, PostgreSQL, and different user roles.'
  },
  {
    icon: Database,
    title: 'AI & Data Annotation',
    category: 'Artificial Intelligence',
    description: 'Learning and exploring data annotation, data preparation, cleaning, and validation.'
  },
  {
    icon: Map,
    title: 'Kisumu Traffic Escape Routes',
    category: 'GIS Concept',
    description: 'A concept exploring geographical information and alternative traffic routes around Kisumu.'
  },
  {
    icon: Code2,
    title: 'Kisumu Second-Hand Market',
    category: 'Digital Marketplace',
    description: 'A marketplace concept for connecting buyers and sellers of second-hand items.'
  },
  {
    icon: Camera,
    title: 'Capture 1 Motion',
    category: 'Photography & Media',
    description: 'A creative photography and visual storytelling brand.'
  },
  {
    icon: Code2,
    title: 'Cliff Owino Portfolio',
    category: 'Personal Website',
    description: 'My personal portfolio showcasing my education, learning journey, interests, and projects.'
  }
];

function Projects() {
  return (
    <main className="projects-page">
      <section className="projects-section">
        <div className="section-heading">
          <span>WHAT I AM EXPLORING</span>
          <h1>My Projects.</h1>
          <p>
            A collection of practical work, learning experiences,
            creative ideas, and concepts I am developing.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article className="project-card" key={project.title}>
                <div className="project-icon">
                  <Icon size={28} />
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <span className="project-more">
                  Project Overview <ArrowUpRight size={17} />
                </span>
              </article>
            );
          })}
        </div>

        <div className="projects-note">
          <p>
            Some projects are ongoing or conceptual. This page reflects
            my learning and development journey rather than claiming
            that every idea is a completed product.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Projects;
