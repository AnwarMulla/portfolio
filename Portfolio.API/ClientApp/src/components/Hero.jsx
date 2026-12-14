import { useState } from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail, Code2, Layers, Database } from 'lucide-react';
import ResumeModal from './ResumeModal';

const marqueeItems = [
  'C#',
  'ASP.NET Core 8',
  'ASP.NET MVC',
  'Razor',
  'Entity Framework Core',
  'SQL Server',
  'React 18',
  'Angular',
  'JavaScript ES6+',
  'REST APIs',
  'HTML & CSS',
  'Git',
];

function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const scrollTo = (event, selector) => {
    event.preventDefault();
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-spot" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="hero-eyebrow anim" style={{ '--d': '80ms' }}>
            <span className="status-dot" />
            Available for full-time roles
          </span>

          <h1 className="hero-title">
            <span className="hero-line"><span>Full-stack</span></span>
            <span className="hero-line"><span>engineer.</span></span>
            <span className="hero-line hero-line-sm">
              <span>I build <em>real</em> products for the web.</span>
            </span>
          </h1>

          <p className="hero-lede anim" style={{ '--d': '420ms' }}>
            I&apos;m <strong>Anwar Mulla</strong> — a developer based in Pune, India.
            I specialize in <strong>C#, ASP.NET Core, ASP.NET MVC, React and Angular</strong>, and I care about
            clean architecture, fast interfaces and the small details that make software
            feel effortless.
          </p>

          <div className="hero-actions anim" style={{ '--d': '540ms' }}>
            <a href="#projects" className="btn-primary" onClick={(event) => scrollTo(event, '#projects')}>
              View selected work
              <ArrowUpRight size={17} />
            </a>
            <button type="button" className="btn-outline" onClick={() => setIsResumeOpen(true)}>
              <Download size={16} />
              View résumé
            </button>
          </div>

          <div className="hero-socials anim" style={{ '--d': '660ms' }}>
            <a href="https://github.com/AnwarMulla" target="_blank" rel="noopener noreferrer">
              <Github size={15} />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/anwar-mulla/" target="_blank" rel="noopener noreferrer">
              <Linkedin size={15} />
              LinkedIn
            </a>
            <a href="mailto:anwarmulla1717@gmail.com">
              <Mail size={15} />
              Email
            </a>
          </div>
        </div>

        <div className="hero-visual anim" style={{ '--d': '260ms' }}>
          <div className="portrait-float">
            <div className="portrait-shell" data-tilt>
              <img
                src="/profile.png"
                alt="Anwar Mulla, full-stack .NET, React and Angular developer"
                className="portrait-img"
              />

              <div className="portrait-meta">
                <div>
                  <strong>Anwar Mulla</strong>
                  <small>Full-stack developer</small>
                </div>
                <span className="meta-arrow">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </div>

            <div className="orbit-badge" aria-hidden="true">
              <svg className="orbit-text" viewBox="0 0 100 100">
                <defs>
                  <path
                    id="orbitPath"
                    d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  />
                </defs>
                <text>
                  <textPath href="#orbitPath">
                    OPEN TO WORK · FULL-STACK ·
                  </textPath>
                </text>
              </svg>
              <span className="orbit-core">
                <ArrowUpRight size={19} />
              </span>
            </div>

            <div className="float-chip chip-a">
              <Code2 size={13} />
              ASP.NET Core / MVC
            </div>
            <div className="float-chip chip-b">
              <Layers size={13} />
              React / Angular
            </div>
            <div className="float-chip chip-c">
              <Database size={13} />
              SQL Server
            </div>
          </div>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div className="marquee-group" key={group}>
              {marqueeItems.map((item) => (
                <span className="marquee-item" key={`${group}-${item}`}>{item}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
}

export default Hero;
