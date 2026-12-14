import { useState } from 'react';
import { ShieldCheck, X, Trash2, Download, Mail, RefreshCw, Server, AlertCircle } from 'lucide-react';

function AdminDrawer({ isOpen, onClose }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const fetchMessages = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/contact');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      setMessages(Array.isArray(data) ? data : []);
      setFetched(true);
    } catch {
      setMessages([]);
      setFetched(true);
      setError('Could not reach the inquiries endpoint. Make sure the API is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const previous = messages;
    setMessages((current) => current.filter((message) => message.id !== id));

    try {
      const response = await fetch(`/api/contact/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Delete failed');
    } catch {
      setMessages(previous);
      setError('The message could not be deleted. Please try again.');
    }
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(messages, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'contact_inquiries.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const filtered = messages.filter((message) => {
    const query = search.toLowerCase();
    return (
      message.name?.toLowerCase().includes(query) ||
      message.email?.toLowerCase().includes(query) ||
      message.subject?.toLowerCase().includes(query)
    );
  });

  if (!isOpen) return null;

  return (
    <div className="admin-modal-backdrop" onClick={onClose}>
      <div
        className="admin-modal-content"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Contact inquiries"
      >
        <div className="admin-modal-header">
          <div className="admin-title-group">
            <ShieldCheck size={19} className="text-gold" />
            <div>
              <h3>Inquiries</h3>
              <span className="subtitle-text">Messages submitted through the contact form</span>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close inquiries">
            <X size={18} />
          </button>
        </div>

        <div className="admin-modal-body">
          <div className="admin-actions-bar">
            <button type="button" className="btn-sandbox" onClick={fetchMessages} disabled={loading}>
              <RefreshCw size={14} className={loading ? 'spin' : ''} />
              {fetched ? 'Refresh' : 'Load inquiries'}
            </button>

            {messages.length > 0 && (
              <button type="button" className="btn-sandbox-outline" onClick={exportJson}>
                <Download size={14} /> Export JSON
              </button>
            )}

            <input
              type="text"
              className="admin-search-input"
              placeholder="Search name, email or subject…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search inquiries"
            />
          </div>

          {error && (
            <div className="form-error" role="alert" style={{ marginBottom: 16 }}>
              {error}
            </div>
          )}

          {!fetched && (
            <div className="admin-empty-state">
              <Server size={30} className="text-gold" />
              <p>Load the inquiries stored by the .NET API.</p>
            </div>
          )}

          {fetched && filtered.length === 0 && !error && (
            <div className="admin-empty-state">
              <AlertCircle size={26} />
              <p>No contact messages found.</p>
            </div>
          )}

          {fetched && filtered.length > 0 && (
            <div className="admin-messages-list">
              {filtered.map((message) => (
                <article className="admin-message-card" key={message.id}>
                  <div className="message-card-header">
                    <div className="sender-info">
                      <Mail size={14} className="text-cyan" />
                      <span className="sender-name">{message.name}</span>
                      <span className="sender-email">&lt;{message.email}&gt;</span>
                    </div>
                    <button
                      type="button"
                      className="btn-delete-msg"
                      onClick={() => handleDelete(message.id)}
                      title="Delete message"
                      aria-label={`Delete message from ${message.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <h4 className="msg-subject">{message.subject}</h4>
                  <p className="msg-body">{message.message}</p>
                  <span className="msg-time">
                    Received {new Date(message.sentAt).toLocaleString()}
                  </span>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDrawer;
