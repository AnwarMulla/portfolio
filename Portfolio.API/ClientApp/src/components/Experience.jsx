import { MapPin } from 'lucide-react';

const experiences = [
  {
    role: 'Junior .NET Developer',
    company: 'ShreeCom InfoTech Pvt Ltd',
    location: 'Pune, Maharashtra',
    date: 'Jul 2025 — Present',
    techStack: ['C#', 'ASP.NET Core 8', 'SQL Server', 'JavaScript', 'SOLID', 'TortoiseSVN'],
    responsibilities: [
      'Developing and maintaining commercial web applications with C#/.NET backends and SQL Server databases.',
      'Designing schemas, stored procedures and T-SQL queries that support real business workflows.',
      'Applying OOP concepts and SOLID principles across the codebase while reviewing and improving existing modules.',
      'Managing version control and team repositories with TortoiseSVN.',
    ],
  },
  {
    role: 'React.js Developer',
    company: 'SMK Solutions',
    location: 'Bagalkote, Karnataka',
    date: 'Feb 2025 — Apr 2025',
    techStack: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'REST APIs', 'Git'],
    responsibilities: [
      'Built responsive single-page interfaces with React hooks and reusable components.',
      'Integrated REST API endpoints and handled asynchronous state cleanly.',
      'Collaborated through Git branches, pull requests and peer review.',
    ],
  },
  {
    role: 'Full Stack .NET Core',
    company: 'Naresh IT',
    location: 'Hyderabad, Telangana',
    date: 'Nov 2023 — Apr 2024',
    techStack: ['C# .NET', 'ASP.NET MVC', 'Web API', 'SQL Server', 'JavaScript'],
    responsibilities: [
      'Completed intensive hands-on training across C#, ASP.NET MVC, Web API and SQL Server.',
      'Built full-stack practice applications with CRUD operations and MVC architecture.',
      'Studied OOP design patterns, SOLID principles and database management fundamentals.',
    ],
  },
];

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="section-kicker"><i>03</i> Experience</span>
          <h2 className="section-title">A record of <em>shipping.</em></h2>
          <p className="section-sub">
            Commercial work, a frontend role and a full-stack training program — each one added
            something practical to how I build software today.
          </p>
        </div>

        <div className="exp-layout">
          <aside className="exp-aside" data-reveal="left">
            <h3 className="exp-aside-title">Three teams. One <em>craft.</em></h3>
            <p>
              I&apos;ve worked in product teams and on client projects, always close to the
              database and the interface at the same time.
            </p>
            <span className="badge-available">
              <span className="status-dot" />
              Open to new roles
            </span>
          </aside>

          <div className="exp-list">
            {experiences.map((experience, index) => (
              <article
                className="exp-item"
                key={`${experience.company}-${experience.role}`}
                data-reveal
                style={{ '--delay': `${index * 90}ms` }}
              >
                <div className="exp-date">
                  {experience.date}
                  <span>
                    <MapPin size={10} style={{ display: 'inline', marginRight: 4 }} />
                    {experience.location}
                  </span>
                </div>

                <div className="exp-content">
                  <h3>{experience.role}</h3>
                  <span className="exp-company">{experience.company}</span>

                  <div className="exp-tags">
                    {experience.techStack.map((tech) => (
                      <span className="tech-tag" key={tech}>{tech}</span>
                    ))}
                  </div>

                  <ul>
                    {experience.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
