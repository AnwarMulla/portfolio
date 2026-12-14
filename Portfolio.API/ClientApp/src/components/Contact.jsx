import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  MessageSquare,
  Linkedin,
  ArrowUpRight,
  Download,
} from 'lucide-react';

const initialForm = { name: '', email: '', subject: '', message: '' };

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData(initialForm);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="section-kicker"><i>07</i> Contact</span>
          <h2 className="section-title">Let&apos;s build something <em>real.</em></h2>
          <p className="section-sub">
            I&apos;m open to full-time roles, contract work and good conversations about
            backend architecture or frontend craft.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info" data-reveal="left">
            <h3 className="contact-big">
              Have a role or a project in mind? <em>Tell me about it.</em>
            </h3>
            <p>
              I usually reply within a day. If you prefer something more direct, email or
              WhatsApp works just as well.
            </p>

            <div className="contact-links">
              <a href="mailto:anwarmulla1717@gmail.com" className="contact-link">
                <span className="icon"><Mail size={15} /></span>
                <span className="txt">
                  <small>Email</small>
                  <span>anwarmulla1717@gmail.com</span>
                </span>
                <ArrowUpRight size={15} className="arrow" />
              </a>

              <a href="tel:+918971987220" className="contact-link">
                <span className="icon"><Phone size={15} /></span>
                <span className="txt">
                  <small>Phone</small>
                  <span>+91 8971987220</span>
                </span>
                <ArrowUpRight size={15} className="arrow" />
              </a>

              <div className="contact-link">
                <span className="icon"><MapPin size={15} /></span>
                <span className="txt">
                  <small>Location</small>
                  <span>Pune, Maharashtra, India</span>
                </span>
              </div>
            </div>

            <div className="quick-actions">
              <a
                href="https://wa.me/918971987220?text=Hi%20Anwar,%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect!"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-direct"
              >
                <MessageSquare size={14} />
                Chat on WhatsApp
              </a>
              <a
                href="https://www.linkedin.com/in/anwar-mulla/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-linkedin-direct"
              >
                <Linkedin size={14} />
                LinkedIn
              </a>
              <a
                href="/Anwar_Mulla_Resume.pdf"
                download="Anwar_Mulla_Resume.pdf"
                className="btn-resume-direct"
              >
                <Download size={14} />
                Download résumé
              </a>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            id="contact-form"
            data-reveal="right"
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Your email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={254}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Role, project or collaboration"
                value={formData.subject}
                onChange={handleChange}
                maxLength={200}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="A few lines about what you're building or hiring for…"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                maxLength={2000}
                required
              />
            </div>

            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 size={17} className="spin" />
                  Sending…
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send message
                </>
              )}
            </button>

            {status === 'success' && (
              <div className="form-success" role="status">
                Thanks — your message has been received. I&apos;ll get back to you shortly.
              </div>
            )}
            {status === 'error' && (
              <div className="form-error" role="alert">
                Something went wrong. Please try again, or email me at
                anwarmulla1717@gmail.com.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
