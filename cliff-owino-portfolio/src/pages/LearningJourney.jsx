
import {
  Code2,
  Globe,
  Database,
  BrainCircuit,
  Wrench,
  Network,
  Lightbulb,
  BookOpen
} from 'lucide-react';

const learningAreas = [
  {
    icon: Code2,
    title: 'Programming Languages',
    topics: ['Python', 'JavaScript', 'Java', 'C', 'C++']
  },
  {
    icon: Globe,
    title: 'Web Development',
    topics: ['HTML5', 'CSS3', 'React', 'PHP', 'Responsive Design']
  },
  {
    icon: Database,
    title: 'Databases',
    topics: ['MySQL', 'PostgreSQL', 'SQL', 'Database Management']
  },
  {
    icon: BrainCircuit,
    title: 'Artificial Intelligence',
    topics: ['AI Concepts', 'Data Annotation', 'Data Preparation', 'Computer Vision']
  },
  {
    icon: Wrench,
    title: 'Development Tools',
    topics: ['Visual Studio Code', 'Git', 'GitHub', 'XAMPP', 'APIs']
  },
  {
    icon: Network,
    title: 'Networks & Systems',
    topics: ['Computer Networks', 'HTTP', 'Client-Server Architecture']
  },
  {
    icon: Lightbulb,
    title: 'Personal Development',
    topics: ['Problem Solving', 'Teamwork', 'Communication', 'Critical Thinking']
  },
  {
    icon: BookOpen,
    title: 'Academic Learning',
    topics: ['Independent Learning', 'Research', 'Assignments', 'Practical Projects']
  }
];

function LearningJourney() {
  return (
    <main className="learning-page">
      <section className="learning-section">
        <div className="section-heading">
          <span>KNOWLEDGE, SKILLS & DISCOVERY</span>
          <h1>My Learning Journey.</h1>
          <p>
            Exploring different areas of technology, developing practical
            skills, and growing through continuous learning.
          </p>
        </div>

        <div className="learning-grid">
          {learningAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="learning-card" key={area.title}>
                <Icon size={28} />
                <h2>{area.title}</h2>

                <div className="learning-topics">
                  {area.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="learning-footer">
          <p>
            Every project, challenge, and new concept is another
            opportunity to learn, improve, and grow.
          </p>
        </div>
      </section>
    </main>
  );
}

export default LearningJourney;
