import { useState } from 'react';
import { Briefcase, X, Send, Check } from 'lucide-react';
import { soundFX } from '../utils/AudioFX';

function QuickHireBadge() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ company: '', email: '', roleType: 'Full-time' });

  const handleSubmit = (e) => {
    e.preventDefault();
    soundFX.playSuccess();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsOpen(false);
      setFormData({ company: '', email: '', roleType: 'Full-time' });
    }, 2500);
  };

  return (
    <>
      {/* Floating Quick Action Badge */}
      <div
        className="quick-hire-badge"
        onClick={() => {
          soundFX.playClick();
          setIsOpen(true);
        }}
        title="Quick Interview / Hiring Inquiry"
      >
        <span className="badge-ping"></span>
        <Briefcase size={18} />
        <span>Hiring Manager?</span>
      </div>

      {/* Quick Hire Modal */}
      {isOpen && (
        <div className="modal-backdrop" onClick={() => setIsOpen(false)}>
          <div className="modal-content glass-card quick-hire-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-group">
                <span className="section-label">// Quick Inquiry</span>
                <h3>Schedule an Interview / Discussion</h3>
              </div>
              <button className="modal-close-btn" onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-body">
              <p className="modal-description">
                Looking for a Full Stack .NET &amp; React Developer? Leave your contact details below and I&apos;ll respond within 2 hours!
              </p>

              <div className="form-group">
                <label>Company / Organization Name</label>
                <input
                  type="text"
                  placeholder="e.g. Acme Tech Solutions"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Your Email Address</label>
                <input
                  type="email"
                  placeholder="recruiter@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Role Type</label>
                <select
                  value={formData.roleType}
                  onChange={(e) => setFormData({ ...formData, roleType: e.target.value })}
                  className="quick-hire-select"
                >
                  <option value="Full-time">Full-time Role (.NET / React)</option>
                  <option value="Contract">Contract / Project</option>
                  <option value="Interview">Schedule Interview</option>
                </select>
              </div>

              {submitted ? (
                <div className="form-success">
                  <Check size={18} style={{ display: 'inline', marginRight: 6 }} />
                  Thank you! I will get in touch with you shortly.
                </div>
              ) : (
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <Send size={16} />
                  Send Quick Inquiry
                </button>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default QuickHireBadge;
