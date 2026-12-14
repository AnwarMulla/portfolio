import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const stats = [
  { number: '3', suffix: '+', label: 'Full-stack projects shipped end to end' },
  { number: '12', suffix: '+', label: 'Months of commercial development experience' },
  { number: '72.3', suffix: '%', label: 'B.E. aggregate — VTU Belagavi' },
  { number: '4', suffix: '', label: 'Languages spoken: English, Hindi, Kannada, Marathi' },
];

const personalInfo = [
  { label: 'Location', value: 'Pune, Maharashtra, India' },
  { label: 'Email', value: 'anwarmulla1717@gmail.com', copy: true },
  { label: 'Phone', value: '+91 8971987220' },
  { label: 'Current role', value: 'Junior .NET Developer' },
  { label: 'Company', value: 'ShreeCom InfoTech Pvt Ltd' },
  { label: 'Focus', value: 'Backend APIs & React / Angular interfaces' },
];

const principles = [
  {
    title: 'Clean, boring architecture',
    desc: 'SOLID boundaries, thin controllers and explicit DTOs — code that is easy to change on a Friday afternoon.',
  },
  {
    title: 'APIs designed for people',
    desc: 'Predictable routes, honest status codes and response shapes that a frontend developer can trust.',
  },
  {
    title: 'Databases that hold up',
    desc: 'Normalised schemas, indexed queries and EF Core relationships built for real traffic, not demos.',
  },
  {
    title: 'Details in the interface',
    desc: 'Motion, spacing and feedback used with restraint so the product feels calm and considered.',
  },
];

function About() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('anwarmulla1717@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="section-kicker"><i>01</i> About</span>
          <h2 className="section-title">Engineering with <em>intent.</em></h2>
          <p className="section-sub">
            I enjoy problems that need both a solid data model and a thoughtful interface —
            and I like leaving codebases cleaner than I found them.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-main" data-reveal="left">
            <p className="about-lead">
              I&apos;m a full-stack developer who believes good software is mostly
              <em> clear thinking</em> — the code is just where it lands.
            </p>

            <p className="about-body">
              At ShreeCom InfoTech I work across C#, ASP.NET Core 8, ASP.NET MVC and SQL Server,
              building the APIs, database logic and interfaces behind commercial applications.
              I care about OOP, SOLID principles and the kind of clean structure that makes a
              project pleasant for the next developer.
            </p>
            <p className="about-body">
              On the frontend I build with React 18 and Angular — reusable components,
              predictable state and responsive layouts. I&apos;m currently deepening my understanding of system
              design and modern testing practices.
            </p>

            <div className="about-facts">
              {personalInfo.map((item) => (
                <div className="about-fact" key={item.label}>
                  <span className="label">{item.label}</span>
                  <span className="value">
                    {item.value}
                    {item.copy && (
                      <button
                        type="button"
                        className="btn-copy-mini"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                      >
                        {copied ? <Check size={12} className="text-emerald" /> : <Copy size={12} />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className="principles">
              {principles.map((principle, index) => (
                <div className="principle-row" key={principle.title}>
                  <span className="num">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h4>{principle.title}</h4>
                    <p>{principle.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="about-side" data-reveal="right">
            <div className="stats-grid">
              {stats.map((stat) => (
                <div className="stat-card" key={stat.label}>
                  <div className="stat-number">
                    {stat.number}
                    <small>{stat.suffix}</small>
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="about-note">
              <span className="note-label">
                <span className="status-dot" style={{ background: '#d8ff61' }} />
                Currently
              </span>
              <p>
                Working as a <strong>Junior .NET Developer</strong> at ShreeCom InfoTech,
                Pune — and open to full-time backend or full-stack roles where I can keep
                growing.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default About;
