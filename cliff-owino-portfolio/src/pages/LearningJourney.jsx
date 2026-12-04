
import {
  Code2,
  Globe,
  Database,
  BrainCircuit,
  Wrench,
  Network,
  Lightbulb,
  BookOpen,
  GraduationCap,
  Users,
  Search,
  BriefcaseBusiness
} from 'lucide-react';

const learningCategories = [
  {
    title: 'Programming Languages',
    icon: Code2,
    description: 'Exploring programming languages and how they solve different computing problems.',
    skills: [
      {
        name: 'Python',
        example: 'Automating file backups, extracting information from websites with BeautifulSoup, and exploring machine learning with PyTorch.'
      },
      {
        name: 'JavaScript',
        example: 'Validating signup forms, creating interactive maps, and developing backend services with Node.js.'
      },
      {
        name: 'Java',
        example: 'Developing Android applications, banking systems, and backend services for e-commerce platforms.'
      },
      {
        name: 'C',
        example: 'Exploring microcontroller programming, operating system concepts, and embedded device development.'
      },
      {
        name: 'C++',
        example: 'Understanding game engines, high-performance applications, and real-time physics simulations.'
      }
    ]
  },
  {
    title: 'Web Development',
    icon: Globe,
    description: 'Building websites and interactive applications for different devices and users.',
    skills: [
      {
        name: 'HTML5',
        example: 'Structuring websites with semantic elements such as headers, articles, forms, and video sections.'
      },
      {
        name: 'CSS3',
        example: 'Creating professional layouts, color themes, responsive designs, and animated buttons.'
      },
      {
        name: 'React',
        example: 'Building reusable components such as shopping carts, search bars, navigation menus, and dashboards.'
      },
      {
        name: 'PHP',
        example: 'Processing login forms, communicating with databases, and generating dynamic website content.'
      },
      {
        name: 'Responsive Design',
        example: 'Using Flexbox, CSS Grid, and media queries to make websites work on phones, tablets, and computers.'
      }
    ]
  },
  {
    title: 'Databases',
    icon: Database,
    description: 'Learning how to store, organize, retrieve, and manage application data.',
    skills: [
      {
        name: 'MySQL',
        example: 'Storing customer accounts, product information, inventory records, and order histories.'
      },
      {
        name: 'PostgreSQL',
        example: 'Managing relational data, location information, and structured application records.'
      },
      {
        name: 'SQL',
        example: 'Writing queries to retrieve active users, filter records, join tables, and generate reports.'
      },
      {
        name: 'Database Management',
        example: 'Designing organized tables, creating indexes, maintaining data integrity, and planning database backups.'
      }
    ]
  },
  {
    title: 'Artificial Intelligence',
    icon: BrainCircuit,
    description: 'Exploring intelligent systems, data preparation, and machine learning concepts.',
    skills: [
      {
        name: 'AI Concepts',
        example: 'Understanding supervised learning, unsupervised learning, neural networks, and how machines learn from data.'
      },
      {
        name: 'Data Annotation',
        example: 'Labelling images, drawing bounding boxes around objects, and categorizing text for machine learning datasets.'
      },
      {
        name: 'Data Preparation',
        example: 'Removing duplicate records, handling missing values, and cleaning datasets before analysis or model training.'
      },
      {
        name: 'Computer Vision',
        example: 'Exploring object detection, receipt scanning with OCR, and systems that identify visual patterns.'
      }
    ]
  },
  {
    title: 'Development Tools',
    icon: Wrench,
    description: 'Using software development tools to write, test, manage, and publish applications.',
    skills: [
      {
        name: 'Visual Studio Code',
        example: 'Writing code, debugging applications, and using extensions to improve development workflows.'
      },
      {
        name: 'Git',
        example: 'Tracking code changes, creating branches, committing updates, and recovering earlier versions.'
      },
      {
        name: 'GitHub',
        example: 'Hosting code repositories, collaborating through pull requests, and managing project versions.'
      },
      {
        name: 'XAMPP',
        example: 'Running local Apache and MySQL services to develop and test PHP applications.'
      },
      {
        name: 'APIs',
        example: 'Connecting applications to external services, retrieving information, and integrating payment services such as M-Pesa.'
      }
    ]
  },
  {
    title: 'Networks & Systems',
    icon: Network,
    description: 'Understanding how computers communicate and how web applications work behind the scenes.',
    skills: [
      {
        name: 'Computer Networks',
        example: 'Understanding IP addresses, DNS, routers, network connections, and troubleshooting with ping and tracert.'
      },
      {
        name: 'HTTP',
        example: 'Understanding GET and POST requests and interpreting response codes such as 200, 404, and 500.'
      },
      {
        name: 'Client-Server Architecture',
        example: 'Understanding how a frontend sends requests to a backend, which processes information and communicates with a database.'
      }
    ]
  },
  {
    title: 'Personal Development & Academic Learning',
    icon: GraduationCap,
    description: 'Developing the academic, communication, and problem-solving abilities needed in technology.',
    skills: [
      {
        name: 'Problem Solving',
        example: 'Breaking complex software errors into smaller problems, identifying their causes, and testing solutions.'
      },
      {
        name: 'Teamwork',
        example: 'Working with others on frontend and backend tasks and combining contributions into one application.'
      },
      {
        name: 'Communication',
        example: 'Explaining technical ideas clearly, documenting projects, and sharing progress with collaborators.'
      },
      {
        name: 'Critical Thinking',
        example: 'Comparing different technical solutions based on security, performance, cost, and maintainability.'
      },
      {
        name: 'Academic Learning',
        example: 'Studying algorithms, data structures, computer science theory, and software design through coursework.'
      },
      {
        name: 'Independent Learning',
        example: 'Using documentation, tutorials, and experimentation to understand unfamiliar technologies.'
      },
      {
        name: 'Research Assignments',
        example: 'Comparing technologies, investigating computing topics, and preparing structured technical reports.'
      },
      {
        name: 'Practical Projects',
        example: 'Applying programming, databases, and web development knowledge to build complete applications.'
      }
    ]
  }
];

function LearningJourney() {
  return (
    <main className="learning-page">
      <section className="learning-section">

        <div className="section-heading">
          <p className="hero-location">KNOWLEDGE • SKILLS • DISCOVERY</p>
          <h1>
            My Learning <span>Journey.</span>
          </h1>
          <p>
            My journey in Computer Science is built around continuous learning,
            practical experimentation, and discovering how technology can solve
            real-world problems. Here are the skills I am exploring and examples
            of how they can be applied in real applications.
          </p>
        </div>

        <div className="learning-grid">
          {learningCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <article className="learning-card" key={category.title}>
                <div className="learning-card-heading">
                  <div className="learning-card-icon">
                    <Icon />
                  </div>

                  <span className="learning-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3>{category.title}</h3>

                <p>{category.description}</p>

                <div className="learning-skills">
                  {category.skills.map((skill) => (
                    <div className="learning-skill" key={skill.name}>
                      <h4>{skill.name}</h4>
                      <p>{skill.example}</p>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="learning-footer">
          <Lightbulb size={24} />

          <div>
            <h3>Learning Through Practice</h3>
            <p>
              Every concept becomes more meaningful when applied. Through
              coursework, independent research, experimentation, and practical
              projects, I continue developing my technical abilities and
              problem-solving skills.
            </p>
          </div>
        </div>

      </section>
    </main>
  );
}

export default LearningJourney;
