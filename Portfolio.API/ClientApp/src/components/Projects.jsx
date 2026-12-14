import { useEffect, useState } from 'react';
import { X, Layers, CheckCircle2, Terminal, Search, ArrowUpRight } from 'lucide-react';
import QrGeneratorSandbox from './QrGeneratorSandbox';
import WeatherSandbox from './WeatherSandbox';

const defaultProjects = [
  {
    id: 'weather',
    category: 'React.js',
    title: 'Weather Forecast Application',
    description:
      'A clean weather app that fetches live conditions for any city from a public REST API — temperature, humidity, wind and pressure, with a responsive, mobile-first interface.',
    tech: ['React.js', 'REST APIs', 'JavaScript', 'CSS3'],
    features: [
      'Real-time weather data from the OpenWeather API',
      'City search with instant UI updates',
      'Temperature, humidity, wind speed and pressure detail',
      'Responsive, mobile-first layout',
    ],
    role: 'Frontend Developer — designed and built the interface, search flow and API integration.',
    hasLiveDemo: true,
  },
  {
    id: 'qrcode',
    category: '.NET / C#',
    title: 'QR & Barcode Generator',
    description:
      'An ASP.NET MVC application that generates QR codes and barcodes for URLs, emails, phone numbers and plain text — with downloadable output and a stored history in SQL Server.',
    tech: ['C#', 'ASP.NET MVC', 'SQL Server', 'QRCoder', 'JavaScript'],
    features: [
      'QR and barcode generation for multiple data types',
      'High-resolution PNG download',
      'Generation history persisted in SQL Server',
      'Clean MVC separation across controllers, views and data',
    ],
    role: '.NET Developer — implemented controller actions, QR library integration and SQL queries.',
    hasLiveDemo: true,
  },
  {
    id: 'portfolio',
    category: 'Full Stack',
    title: 'Full-Stack Portfolio Platform',
    description:
      'This site: an ASP.NET Core 8 Web API backend with React 18 and Vite on the frontend, including live project data, a contact pipeline and an interactive assistant.',
    tech: ['ASP.NET Core 8', 'React 18', 'Vite', 'C#', 'REST API', 'CSS Design System'],
    features: [
      'SPA architecture with typed API contracts',
      'Projects, skills and contact endpoints',
      'Server-side contact persistence',
      'Responsive, accessible interface with restrained motion',
    ],
    role: 'Full-stack Developer — designed the API, React components and the design system.',
    hasLiveDemo: true,
  },
];

function Projects() {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [projectsList, setProjectsList] = useState(defaultProjects);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const loadProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        if (!response.ok) return;
        const data = await response.json();
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setProjectsList(data);
        }
      } catch {
        /* Keep local data when the API is unavailable. */
      }
    };

    loadProjects();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProjects = projectsList.filter((project) => {
    const matchesCategory =
      filter === 'All' ||
      project.category === filter ||
      project.tech.some((tech) => tech.includes(filter));

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.tech.some((tech) => tech.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="section-kicker"><i>04</i> Selected work</span>
          <h2 className="section-title">Things I&apos;ve <em>built.</em></h2>
          <p className="section-sub">
            Three projects that show the range: a live React app, a data-backed .NET tool and
            this full-stack platform. Open any card for the case study and a working demo.
          </p>
        </div>

        <div className="projects-toolbar" data-reveal>
          <div className="project-search-input-wrapper">
            <Search size={15} className="search-icon" />
            <input
              type="search"
              placeholder="Search by technology or keyword…"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Search projects"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <div className="project-filter-tabs" role="tablist" aria-label="Filter projects">
            {['All', 'Full Stack', '.NET / C#', 'React.js'].map((tab) => (
              <button
                type="button"
                key={tab}
                className={`filter-tab ${filter === tab ? 'active' : ''}`}
                onClick={() => setFilter(tab)}
                role="tab"
                aria-selected={filter === tab}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article
              className="project-card"
              key={project.id}
              data-reveal
              style={{ '--delay': `${index * 70}ms` }}
            >
              <div className={`project-visual pv-${project.id}`}>
                <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="project-category-badge">{project.category}</span>

                {project.id === 'weather' && (
                  <>
                    <span className="sun" />
                    <span className="cloud c1" />
                    <span className="cloud c2" />
                    <span className="temp-ghost">28<small>°C</small></span>
                  </>
                )}

                {project.id === 'qrcode' && (
                  <>
                    <div className="pv-qr" aria-hidden="true">
                      {Array.from({ length: 49 }).map((_, cell) => (
                        <i key={cell} />
                      ))}
                    </div>
                    <span className="pv-qr-code">QR / EAN-13</span>
                  </>
                )}

                {project.id === 'portfolio' && (
                  <div className="pv-browser" aria-hidden="true">
                    <div className="pv-browser-bar">
                      <i /><i /><i />
                    </div>
                    <div className="pv-browser-body">
                      <span />
                      <span />
                      <span />
                      <span />
                      <div className="pv-browser-grid">
                        <i /><i /><i />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="project-body">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span className="tech-tag" key={tech}>{tech}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="project-open"
                  onClick={() => setSelectedProject(project)}
                >
                  Explore case study
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </article>
          ))}

          {filteredProjects.length === 0 && (
            <div className="projects-empty">
              No projects match that search. Try a different technology.
            </div>
          )}
        </div>
      </div>

      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div
            className="modal-content project-modal-large"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <div className="modal-header">
              <div className="modal-title-group">
                <span className="section-label">{selectedProject.category}</span>
                <h3>{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={19} />
              </button>
            </div>

            <div className="modal-body">
              <p className="modal-description">{selectedProject.description}</p>

              {selectedProject.id === 'qrcode' && (
                <div className="sandbox-embed-section">
                  <QrGeneratorSandbox />
                </div>
              )}

              {selectedProject.id === 'weather' && (
                <div className="sandbox-embed-section">
                  <WeatherSandbox />
                </div>
              )}

              {selectedProject.id === 'portfolio' && (
                <div className="sandbox-embed-section">
                  <div className="sandbox-card glass-card">
                    <div className="sandbox-header">
                      <div className="sandbox-title">
                        <Terminal size={17} className="text-gold" />
                        <h4>ASP.NET Core 8 + React architecture</h4>
                      </div>
                      <span className="sandbox-badge">REST API</span>
                    </div>
                    <p className="architecture-text">
                      The backend exposes <code>/api/projects</code>, <code>/api/skills</code>,{' '}
                      <code>/api/contact</code>, <code>/api/assistant/chat</code> and{' '}
                      <code>/api/health</code>. The React 18 SPA consumes those endpoints through
                      a Vite proxy in development and same-origin requests in production.
                    </p>
                  </div>
                </div>
              )}

              <div className="modal-section">
                <h4><Layers size={17} /> Key features</h4>
                <ul className="modal-features-list">
                  {selectedProject.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 size={15} className="text-cyan" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h4>Role &amp; responsibilities</h4>
                <p className="modal-role-text">{selectedProject.role}</p>
              </div>

              <div className="modal-section">
                <h4>Technologies</h4>
                <div className="project-tech">
                  {selectedProject.tech.map((tech) => (
                    <span className="tech-tag" key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn-outline" onClick={() => setSelectedProject(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
