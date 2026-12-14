import { useEffect, useState } from 'react';

const defaultSkills = [
  {
    category: 'Full Stack .NET',
    skills: [
      { name: 'C# / .NET 8', level: 88, experience: 'OOP, async/await, LINQ, generics, SOLID principles and clean service boundaries.' },
      { name: 'ASP.NET Core Web API', level: 86, experience: 'REST controllers, middleware, dependency injection, action filters and DTO mapping.' },
      { name: 'ASP.NET MVC', level: 82, experience: 'Controllers, areas, routing, model binding, validation and action filters.' },
      { name: 'Razor Views & Layouts', level: 80, experience: 'Strongly typed views, layouts, partials, sections and HTML helpers.' },
      { name: 'Entity Framework Core', level: 78, experience: 'Code-first models, relationships, migrations and query performance tuning.' },
      { name: 'LINQ & ADO.NET', level: 78, experience: 'Query syntax, projections, deferred execution and parameterised data access.' },
      { name: 'SQL Server (T-SQL)', level: 82, experience: 'Joins, stored procedures, indexing, transactions and schema design.' },
      { name: 'REST API Design', level: 85, experience: 'HTTP verbs, status codes, Swagger/OpenAPI and predictable payloads.' },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React.js', level: 80, experience: 'Hooks, component composition, state management and SPA routing.' },
      { name: 'Angular', level: 75, experience: 'Components, services, routing, RxJS observables, reactive forms and HTTP integration.' },
      { name: 'JavaScript (ES6+)', level: 85, experience: 'Async patterns, array methods, modules and DOM fundamentals.' },
      { name: 'HTML5 & CSS3', level: 90, experience: 'Flexbox, Grid, responsive layouts and accessible, restrained motion.' },
      { name: 'Bootstrap & Tailwind', level: 80, experience: 'Utility-driven layouts, design tokens and component systems.' },
    ],
  },
  {
    category: 'Tools & Workflow',
    skills: [
      { name: 'Git & GitHub', level: 85, experience: 'Branching, pull requests and clean, reviewable commit history.' },
      { name: 'Visual Studio / VS Code', level: 90, experience: 'Debugging, profiling, extensions and everyday CLI workflows.' },
      { name: 'Postman & Swagger', level: 85, experience: 'API testing, environments, collections and contract checks.' },
      { name: 'TortoiseSVN', level: 75, experience: 'Legacy repository checkouts, conflict resolution and release tags.' },
    ],
  },
];

const toolbelt = [
  'C#',
  'ASP.NET Core 8',
  'ASP.NET MVC',
  'Razor',
  'LINQ',
  'Entity Framework Core',
  'SQL Server',
  'React 18',
  'Angular',
  'Vite',
  'JavaScript ES6+',
  'REST APIs',
  'Swagger',
  'Git',
  'TortoiseSVN',
  'Figma',
];

function Skills() {
  const [skillsData, setSkillsData] = useState(defaultSkills);
  const [activeCategory, setActiveCategory] = useState(defaultSkills[0].category);

  useEffect(() => {
    let cancelled = false;

    const loadSkills = async () => {
      try {
        const response = await fetch('/api/skills');
        if (!response.ok) return;
        const data = await response.json();
        // Ignore an older API payload so the local, current skill model still renders
        // until the backend is restarted with the matching categories.
        const hasCurrentSchema =
          Array.isArray(data) && data.some((category) => category.category === 'Full Stack .NET');
        if (!cancelled && hasCurrentSchema) {
          setSkillsData(data);
          setActiveCategory(data[0].category);
        }
      } catch {
        /* Keep the local defaults when the API is unavailable. */
      }
    };

    loadSkills();
    return () => {
      cancelled = true;
    };
  }, []);

  const activeSkills =
    skillsData.find((category) => category.category === activeCategory) || skillsData[0];

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="section-kicker"><i>02</i> Stack</span>
          <h2 className="section-title">The tools I use to <em>ship.</em></h2>
          <p className="section-sub">
            A practical stack, chosen for reliability. Backend depth in C#, ASP.NET Core and
            MVC, modern React and Angular frontends, and a healthy respect for the database
            underneath.
          </p>
        </div>

        <div className="skills-layout">
          <div className="skills-menu" data-reveal="left">
            {skillsData.map((category, index) => (
              <button
                type="button"
                key={category.category}
                className={`skill-cat-btn ${category.category === activeCategory ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.category)}
              >
                {category.category}
                <span className="cat-index">{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>

          <div className="skills-panel" data-reveal="right">
            <div className="skill-list" key={activeCategory}>
              {activeSkills.skills.map((skill, index) => (
                <div className="skill-row" key={skill.name}>
                  <header>
                    <h4>{skill.name}</h4>
                    <span className="skill-pct">{skill.level}%</span>
                  </header>
                  <div className="skill-track">
                    <span
                      className="skill-fill"
                      style={{
                        '--level': `${skill.level}%`,
                        '--bar-delay': `${index * 90}ms`,
                      }}
                    />
                  </div>
                  <p>{skill.experience}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="toolbelt" data-reveal>
          <span className="toolbelt-label">Also working with</span>
          {toolbelt.map((tool) => (
            <span className="tech-tag" key={tool}>{tool}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
