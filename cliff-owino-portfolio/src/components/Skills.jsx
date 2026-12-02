
import {
  Code2,
  Layers,
  Database,
  Wrench,
  Network,
  Users
} from 'lucide-react';

const skillGroups = [
  {
    number: '01',
    title: 'Programming Languages',
    icon: Code2,
    skills: [
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 90 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'Java', level: 60 },
      { name: 'C', level: 50 },
      { name: 'C++', level: 50 },
      { name: 'SQL', level: null }
    ]
  },
  {
    number: '02',
    title: 'Frameworks',
    icon: Layers,
    skills: []
  },
  {
    number: '03',
    title: 'Databases',
    icon: Database,
    skills: []
  },
  {
    number: '04',
    title: 'Tools',
    icon: Wrench,
    skills: []
  },
  {
    number: '05',
    title: 'Networking & APIs',
    icon: Network,
    skills: []
  },
  {
    number: '06',
    title: 'Soft Skills',
    icon: Users,
    skills: []
  }
];

export default function Skills() {
  return (
    <section className="skills section-padding" id="skills">

      <div className="section-label">
        02 — TECHNICAL EXPERTISE
      </div>

      <div className="section-heading">
        <h2>
          My <span>skills.</span>
        </h2>

        <p>
          My technical capabilities, tools, and
          professional strengths developed through
          learning and practical projects.
        </p>
      </div>

      <div className="skills-grid">

        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <article
              className="skill-card"
              key={group.number}
            >

              <div className="skill-card-top">
                <span>{group.number} / EXPERTISE</span>
                <Icon size={24} />
              </div>

              <h3>{group.title}</h3>

              {group.skills.length > 0 ? (
                <div className="skill-list">

                  {group.skills.map((skill) => (
                    <div
                      className="skill-item"
                      key={skill.name}
                    >

                      <div className="skill-info">
                        <span>{skill.name}</span>

                        <small>
                          {skill.level !== null
                            ? `${skill.level}%`
                            : 'To be rated'}
                        </small>
                      </div>

                      {skill.level !== null && (
                        <div className="skill-progress">
                          <div
                            className="skill-progress-fill"
                            style={{
                              width: `${skill.level}%`
                            }}
                          />
                        </div>
                      )}

                    </div>
                  ))}

                </div>
              ) : (
                <p className="skill-placeholder">
                  Skills in this category will be
                  added as your profile develops.
                </p>
              )}

            </article>
          );
        })}

      </div>

    </section>
  );
}
