import { useState } from 'react';
import { Github, Linkedin, Mail, ShieldCheck, ArrowUpRight, FileText } from 'lucide-react';
import AdminDrawer from './AdminDrawer';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

function Footer() {
  const [adminOpen, setAdminOpen] = useState(false);

  const goTo = (event, href) => {
    event.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a
              href="#home"
              className="footer-logo"
              onClick={(event) => goTo(event, '#home')}
              aria-label="Back to top"
            >
              AM<span>.</span>
            </a>
            <p>
              Full-stack developer in Pune, India. Building reliable .NET backends and
              thoughtful React / Angular interfaces — currently open to new opportunities.
            </p>
          </div>

          <div className="footer-col">
            <h5>Navigate</h5>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(event) => goTo(event, link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h5>Get in touch</h5>
            <a className="footer-contact-line" href="mailto:anwarmulla1717@gmail.com">
              anwarmulla1717@gmail.com
            </a>
            <a className="footer-contact-line" href="tel:+918971987220">
              +91 8971987220
            </a>
            <a
              className="footer-contact-line"
              href="https://www.linkedin.com/in/anwar-mulla/"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/anwar-mulla
              <ArrowUpRight size={12} style={{ display: 'inline', marginLeft: 4 }} />
            </a>
            <a
              className="footer-contact-line"
              href="https://github.com/AnwarMulla"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/AnwarMulla
              <ArrowUpRight size={12} style={{ display: 'inline', marginLeft: 4 }} />
            </a>
            <a
              className="footer-contact-line resume-contact-line"
              href="/Anwar_Mulla_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Résumé (PDF)
              <FileText size={12} style={{ display: 'inline', marginLeft: 4 }} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Anwar Mulla. Built with <strong>.NET 8</strong> and{' '}
            <strong>React 18</strong>.
          </p>

          <div className="footer-social">
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              title="Open inquiries panel"
              aria-label="Open inquiries panel"
            >
              <ShieldCheck size={16} />
            </button>
            <a
              href="mailto:anwarmulla1717@gmail.com"
              aria-label="Email Anwar Mulla"
            >
              <Mail size={16} />
            </a>
            <a
              href="https://github.com/AnwarMulla"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/anwar-mulla/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </div>

      <AdminDrawer isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
    </footer>
  );
}

export default Footer;
