import { useState } from 'react';
import { Code2, Server, Check, Copy, Play, Layers } from 'lucide-react';
import ApiPlayground from './ApiPlayground';
import ArchitectureVisualizer from './ArchitectureVisualizer';

const csharpCode = `// ContactController.cs — clean ASP.NET Core Web API
namespace Portfolio.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController : ControllerBase
{
    private readonly ILogger<ContactController> _logger;

    public ContactController(ILogger<ContactController> logger)
    {
        _logger = logger;
    }

    [HttpPost]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public IActionResult SendMessage([FromBody] ContactMessage dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        _logger.LogInformation(
            "New inquiry from {Name} ({Email})", dto.Name, dto.Email);

        SaveMessage(dto);
        return Ok(new { success = true });
    }
}`;

const reactCode = `// useFetchData.js — a small, reusable async data hook
import { useState, useEffect } from 'react';

export function useFetchData(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        setData(await res.json());
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}`;

function CodeShowcase() {
  const [activeTab, setActiveTab] = useState('csharp');
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    const code = activeTab === 'csharp' ? csharpCode : reactCode;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const showCode = activeTab === 'csharp' || activeTab === 'react';

  return (
    <section className="section" id="code-showcase">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="section-kicker"><i>05</i> Code philosophy</span>
          <h2 className="section-title">Clean by <em>default.</em></h2>
          <p className="section-sub">
            Read the actual patterns behind the site, or send a live request to the API.
            Small controllers, explicit contracts and no cleverness for its own sake.
          </p>
        </div>

        <div className="code-shell" data-reveal="scale">
          <div className="code-topbar">
            <div className="code-tabs">
              <button
                type="button"
                className={`code-tab ${activeTab === 'csharp' ? 'active' : ''}`}
                onClick={() => setActiveTab('csharp')}
              >
                <Server size={15} />
                C# API
              </button>
              <button
                type="button"
                className={`code-tab ${activeTab === 'react' ? 'active' : ''}`}
                onClick={() => setActiveTab('react')}
              >
                <Code2 size={15} />
                React hook
              </button>
              <button
                type="button"
                className={`code-tab ${activeTab === 'playground' ? 'active' : ''}`}
                onClick={() => setActiveTab('playground')}
              >
                <Play size={15} className="text-gold" />
                Live API
              </button>
              <button
                type="button"
                className={`code-tab ${activeTab === 'architecture' ? 'active' : ''}`}
                onClick={() => setActiveTab('architecture')}
              >
                <Layers size={15} className="text-cyan" />
                Architecture
              </button>
            </div>

            {showCode && (
              <button type="button" className="code-copy-btn" onClick={copyCode}>
                {copied ? <Check size={14} className="text-emerald" /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy code'}
              </button>
            )}
          </div>

          <div className="code-editor-body">
            {activeTab === 'playground' && <ApiPlayground />}
            {activeTab === 'architecture' && <ArchitectureVisualizer />}

            {showCode && (
              <>
                <div className="editor-window-bar">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                  <span className="window-filename">
                    {activeTab === 'csharp' ? 'ContactController.cs' : 'useFetchData.js'}
                  </span>
                </div>
                <pre className="code-block">
                  <code>{activeTab === 'csharp' ? csharpCode : reactCode}</code>
                </pre>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CodeShowcase;
