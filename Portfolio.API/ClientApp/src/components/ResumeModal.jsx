import { useState } from 'react';
import {
  X,
  Download,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Volume2,
  VolumeX,
  Github,
  Linkedin,
  BadgeCheck,
  FolderGit2,
  FileText,
} from 'lucide-react';

const RESUME_PDF = '/Anwar_Mulla_Resume.pdf';
const RESUME_DOCX = '/Anwar_Mulla_Resume.docx';

const roleSummaries = {
  'Full Stack':
    'Full Stack .NET Developer with nearly 2 years of experience building and maintaining production web applications in C#, ASP.NET Core/MVC and SQL Server, with React and Angular on the frontend. Delivers features end to end — schema design, T-SQL, REST APIs, responsive UI, testing, deployment and production support. Works in Agile teams with peer review, applies OOP/SOLID principles, and uses AI-assisted tooling for debugging and documentation.',
  'DotNet Backend':
    'Backend-focused .NET developer specializing in C#, ASP.NET Core 8 Web API, ASP.NET MVC, Razor views, Entity Framework Core, LINQ, ADO.NET and SQL Server — designing schemas, joins, stored procedures and RESTful services that follow OOP and SOLID principles.',
  'React Frontend':
    'Frontend developer crafting responsive, accessible single-page applications in React 18 and Angular with ES6+ JavaScript, TypeScript and modern CSS — integrating REST APIs, handling async state, and shipping reusable components with clean, maintainable structure.',
};

const coreSkills = [
  ['Languages', 'C#, JavaScript (ES6+), TypeScript, SQL, HTML5, CSS3'],
  ['Backend', 'ASP.NET Core 8, ASP.NET MVC, Web API, REST APIs, EF Core, LINQ, ADO.NET'],
  ['Frontend', 'React.js, Angular, Bootstrap, Tailwind CSS, responsive & accessible UI'],
  ['Databases', 'SQL Server, T-SQL, stored procedures, joins, indexing, schema design'],
  ['Tools', 'Git, GitHub, TortoiseSVN, Visual Studio 2022, VS Code, SSMS, Postman, Swagger'],
  ['Practices', 'OOP, SOLID, Agile/Scrum, debugging, code review, AI-assisted development'],
];

const experience = [
  {
    role: 'Junior .NET Developer',
    company: 'ShreeCom InfoTech Pvt Ltd, Pune',
    dates: 'Jul 2025 — Present',
    bullets: [
      'Develop and maintain production modules in C#, ASP.NET Core/MVC and SQL Server, with HTML, CSS and JavaScript on the frontend.',
      'Design SQL Server schemas and write complex queries, joins and stored procedures to support backend business logic and data access.',
      'Deliver features end to end, from requirement analysis and database design through coding, testing, deployment and production support.',
      'Apply OOP/SOLID principles in Agile sprints with peer reviews and releases; use AI-assisted tooling for debugging and documentation.',
      'Manage source control and releases in TortoiseSVN while following coding standards and peer-review checklists.',
    ],
  },
  {
    role: 'React.js Developer',
    company: 'SMK Solutions, Bagalkote',
    dates: 'Feb 2025 — Apr 2025',
    bullets: [
      'Developed responsive, reusable React.js components for client-facing web applications using HTML5, CSS3 and JavaScript.',
      'Integrated REST APIs and handled asynchronous data, plus loading, error and empty states across browsers.',
      'Delivered sprint scope through Git, code reviews and daily coordination, meeting assigned timelines.',
    ],
  },
  {
    role: 'Independent Study & Projects',
    company: 'Self-directed, Pune',
    dates: 'May 2024 — Jan 2025',
    bullets: [
      'Built Angular and ASP.NET Core practice applications and strengthened SQL Server skills while seeking full-time developer roles.',
    ],
  },
  {
    role: 'Full Stack .NET Core',
    company: 'Naresh IT, Hyderabad',
    dates: 'Nov 2023 — Apr 2024',
    bullets: [
      'Completed an intensive Full Stack .NET program covering C#, ASP.NET MVC, Web API, SQL Server, JavaScript and Angular.',
      'Built CRUD applications applying OOP, SOLID, Entity Framework/ADO.NET and SQL Server.',
      'Practised Git workflows, debugging and testing in Visual Studio across guided capstone projects.',
    ],
  },
];

const projects = [
  {
    name: 'Full-Stack Portfolio Platform',
    tech: 'ASP.NET Core 8, React 18, SQL Server, Vite',
    link: 'https://github.com/AnwarMulla/portfolio',
    bullets: [
      'Designed and built a production-style portfolio with REST APIs, project search and filtering, a contact workflow, AI assistant and admin message panel.',
      'Implemented a layered API with Swagger documentation, a responsive UI and accessible, reduced-motion-aware animations.',
    ],
  },
  {
    name: 'Weather Forecast Application',
    tech: 'React.js, REST API, OpenWeather',
    link: 'https://github.com/AnwarMulla/Weather-Forecast-App',
    bullets: [
      'Developed a responsive weather app with city search and real-time temperature, humidity, wind and condition data.',
      'Handled loading, error and empty states while consuming the OpenWeather REST API with async JavaScript.',
    ],
  },
  {
    name: 'QR & Barcode Generator',
    tech: 'C#, ASP.NET MVC, SQL Server, QRCoder',
    bullets: [
      'Created an ASP.NET MVC app that generates, previews and downloads QR codes and barcodes from text, URL, email and phone input.',
      'Stored generation history in SQL Server and used QRCoder for encoding and image output.',
    ],
  },
];

function ResumeModal({ isOpen, onClose }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [targetRole, setTargetRole] = useState('Full Stack');

  if (!isOpen) return null;

  const stopSpeech = () => {
    if (isPlaying) {
      window.speechSynthesis?.cancel();
      setIsPlaying(false);
    }
  };

  const handleClose = () => {
    stopSpeech();
    onClose();
  };

  const handleSpeechToggle = () => {
    if (!('speechSynthesis' in window)) return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const text =
      'Anwar Mulla is a Full Stack .NET Developer in Pune, India, with nearly two years of experience. He works with C sharp, ASP.NET Core, ASP.NET MVC, SQL Server, React and Angular, and has delivered production features end to end at ShreeCom InfoTech and SMK Solutions.';
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.onend = () => setIsPlaying(false);
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div
        className="modal-content resume-modal-card"
        role="dialog"
        aria-modal="true"
        aria-label="Anwar Mulla résumé"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="section-label">Professional summary</span>
            <h3>Anwar Mulla — Résumé</h3>
          </div>
          <button className="modal-close-btn" onClick={handleClose} aria-label="Close résumé">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body resume-modal-body">
          <div className="role-selector-bar">
            <span className="selector-label">Target view:</span>
            {Object.keys(roleSummaries).map((role) => (
              <button
                key={role}
                type="button"
                className={`role-pill ${targetRole === role ? 'active' : ''}`}
                onClick={() => setTargetRole(role)}
              >
                {role}
              </button>
            ))}

            <button
              type="button"
              className={`speech-btn ${isPlaying ? 'playing' : ''}`}
              onClick={handleSpeechToggle}
              title="Listen to a short audio summary"
            >
              {isPlaying ? <VolumeX size={15} /> : <Volume2 size={15} />}
              <span>{isPlaying ? 'Stop audio' : 'Listen summary'}</span>
            </button>
          </div>

          <div className="resume-contact-bar">
            <a href="mailto:anwarmulla1717@gmail.com">
              <Mail size={14} /> anwarmulla1717@gmail.com
            </a>
            <a href="tel:+918971987220">
              <Phone size={14} /> +91 8971987220
            </a>
            <span>
              <MapPin size={14} /> Pune, India
            </span>
            <a href="https://www.linkedin.com/in/anwar-mulla/" target="_blank" rel="noopener noreferrer">
              <Linkedin size={14} /> in/anwar-mulla
            </a>
            <a href="https://github.com/AnwarMulla" target="_blank" rel="noopener noreferrer">
              <Github size={14} /> AnwarMulla
            </a>
          </div>

          <div className="resume-section">
            <h4><FileText size={18} /> Professional Summary</h4>
            <p>{roleSummaries[targetRole]}</p>
          </div>

          <div className="resume-section">
            <h4><BadgeCheck size={18} /> Core Technical Skills</h4>
            <div className="resume-skill-list">
              {coreSkills.map(([label, value]) => (
                <p key={label}>
                  <strong>{label}:</strong> {value}
                </p>
              ))}
            </div>
          </div>

          <div className="resume-section">
            <h4><Briefcase size={18} /> Experience Highlights</h4>
            <div className="resume-role-list">
              {experience.map((job) => (
                <div className="resume-role" key={job.role}>
                  <div className="resume-role-head">
                    <strong>{job.role}</strong>
                    <span>{job.dates}</span>
                  </div>
                  <small>{job.company}</small>
                  <ul className="modal-features-list">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="resume-section">
            <h4><FolderGit2 size={18} /> Selected Projects</h4>
            <div className="resume-role-list">
              {projects.map((project) => (
                <div className="resume-role" key={project.name}>
                  <div className="resume-role-head">
                    <strong>{project.name}</strong>
                  </div>
                  <small>{project.tech}</small>
                  <ul className="modal-features-list">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  {project.link && (
                    <a
                      className="resume-project-link"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.link.replace('https://', '')}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="resume-section">
            <h4><GraduationCap size={18} /> Education</h4>
            <div className="resume-role">
              <div className="resume-role-head">
                <strong>B.E., Electronics &amp; Communication Engineering</strong>
                <span>2023</span>
              </div>
              <small>Basaveshwar Engineering College (A), Bagalkote · VTU Belagavi · 72.3%</small>
            </div>
            <div className="resume-role">
              <div className="resume-role-head">
                <strong>HSC (PCMB)</strong>
                <span>2019</span>
              </div>
              <small>Tungal Pre-University College, Vijayapura · 83.67%</small>
            </div>
            <div className="resume-role">
              <div className="resume-role-head">
                <strong>SSC</strong>
                <span>2017</span>
              </div>
              <small>Morarji Desai Model Residential School · 83.68%</small>
            </div>
          </div>

          <div className="resume-section">
            <h4><BadgeCheck size={18} /> Certifications</h4>
            <ul className="modal-features-list">
              <li>Full Stack .NET Core — Naresh IT (2024)</li>
              <li>C# (Basic) and SQL (Basic) — HackerRank (2024)</li>
            </ul>
          </div>

          <p className="resume-download-note">
            One-page, ATS-friendly résumé. Download the PDF to share with recruiters.
          </p>
        </div>

        <div className="modal-footer resume-modal-footer">
          <a className="btn-primary" href={RESUME_PDF} download="Anwar_Mulla_Resume.pdf">
            <Download size={16} />
            Download PDF
          </a>
          <a className="btn-outline" href={RESUME_PDF} target="_blank" rel="noopener noreferrer">
            <FileText size={16} />
            Open PDF
          </a>
          <a className="btn-outline resume-docx-link" href={RESUME_DOCX} download="Anwar_Mulla_Resume.docx">
            DOCX
          </a>
          <button type="button" className="btn-outline" onClick={handleClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResumeModal;
