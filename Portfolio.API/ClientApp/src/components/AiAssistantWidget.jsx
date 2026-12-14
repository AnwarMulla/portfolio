import { useEffect, useRef, useState } from 'react';
import { Bot, X, Send, Sparkles, User, Loader2, MessageSquare } from 'lucide-react';

function AiAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hi — I'm Anwar's assistant. Ask me about his stack, projects, experience or how to get in touch.",
      suggestions: ['What are his core skills?', 'Tell me about his projects', 'How can I contact him?'],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, loading]);

  const handleSend = async (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    setMessages((current) => [...current, { sender: 'user', text: query }]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
      });

      if (!response.ok) throw new Error('API error');

      const data = await response.json();
      setMessages((current) => [
        ...current,
        {
          sender: 'bot',
          text: data.answer,
          suggestions: data.suggestions || [],
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          sender: 'bot',
          text:
            'Anwar is a full-stack developer working with C#, ASP.NET Core, ASP.NET MVC, SQL Server, React and Angular. ' +
            'You can reach him at anwarmulla1717@gmail.com.',
          suggestions: ['Tell me about his projects', 'How can I contact him?'],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-widget-container">
      {!isOpen && (
        <button
          type="button"
          className="ai-widget-trigger"
          onClick={() => setIsOpen(true)}
          aria-label="Open the portfolio assistant"
        >
          <Sparkles size={17} className="ai-sparkle-icon" />
          <span>Ask AI</span>
        </button>
      )}

      {isOpen && (
        <div className="ai-chat-drawer" role="dialog" aria-label="Portfolio assistant">
          <div className="ai-chat-header">
            <div className="ai-chat-title">
              <div className="ai-bot-avatar">
                <Bot size={18} />
              </div>
              <div>
                <h4>Anwar&apos;s assistant</h4>
                <span className="online-badge">● Online</span>
              </div>
            </div>
            <button
              type="button"
              className="ai-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              <X size={18} />
            </button>
          </div>

          <div className="ai-chat-body">
            {messages.map((message, index) => (
              <div key={index} className={`chat-bubble-wrapper ${message.sender}`}>
                <div className="chat-avatar">
                  {message.sender === 'bot' ? <Bot size={13} /> : <User size={13} />}
                </div>
                <div className="chat-content">
                  <div className="chat-bubble">{message.text}</div>
                  {message.suggestions?.length > 0 && (
                    <div className="chat-suggestions">
                      {message.suggestions.map((suggestion) => (
                        <button
                          type="button"
                          key={suggestion}
                          className="suggestion-chip"
                          onClick={() => handleSend(suggestion)}
                        >
                          <MessageSquare size={10} />
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="chat-bubble-wrapper bot">
                <div className="chat-avatar"><Bot size={13} /></div>
                <div className="chat-bubble loading-bubble">
                  <Loader2 size={15} className="spin" />
                  Thinking…
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form
            className="ai-chat-footer"
            onSubmit={(event) => {
              event.preventDefault();
              handleSend();
            }}
          >
            <input
              type="text"
              placeholder="Ask about his skills, projects…"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              aria-label="Message the portfolio assistant"
            />
            <button
              type="submit"
              className="ai-send-btn"
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default AiAssistantWidget;
