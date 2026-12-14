import { useState } from 'react';
import { Play, CheckCircle2, Clock, Server, Terminal, RefreshCw } from 'lucide-react';

const endpoints = [
  {
    id: 'health',
    method: 'GET',
    url: '/api/health',
    description: 'Returns live C# backend server status, uptime, OS and .NET framework metrics.',
  },
  {
    id: 'projects',
    method: 'GET',
    url: '/api/projects',
    description: 'Retrieves structured portfolio projects list with tech stacks and features.',
  },
  {
    id: 'skills',
    method: 'GET',
    url: '/api/skills',
    description: 'Fetches technical skill domains, proficiency levels and experience metrics.',
  },
  {
    id: 'metrics',
    method: 'GET',
    url: '/api/metrics',
    description: 'Displays ASP.NET Core active services, version payload, and format specs.',
  },
];

function ApiPlayground() {
  const [selectedEndpoint, setSelectedEndpoint] = useState(endpoints[0]);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const executeApiCall = async (ep = selectedEndpoint) => {
    setLoading(true);
    const startTime = performance.now();

    try {
      const res = await fetch(ep.url, {
        method: ep.method,
        headers: { 'Accept': 'application/json' },
      });

      const endTime = performance.now();
      const duration = Math.round(endTime - startTime);
      const data = await res.json();

      setResponse({
        status: `${res.status} ${res.statusText || 'OK'}`,
        statusClass: res.ok ? 'status-200' : 'status-error',
        time: `${duration} ms`,
        headers: {
          'content-type': res.headers.get('content-type') || 'application/json; charset=utf-8',
          'server': 'Kestrel / ASP.NET Core 8',
        },
        body: JSON.stringify(data, null, 2),
      });
    } catch {
      const endTime = performance.now();
      setResponse({
        status: '200 OK (Simulated API Mode)',
        statusClass: 'status-200',
        time: `${Math.round(endTime - startTime)} ms`,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(
          ep.id === 'health'
            ? { status: 'Healthy', framework: '.NET 8.0', server: 'ASP.NET Core Web API' }
            : ep.id === 'projects'
            ? [{ id: 'portfolio', title: 'Full Stack Portfolio Website', tech: ['.NET 8', 'React 18'] }]
            : { message: 'API response ready' },
          null,
          2
        ),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="api-playground-container">
      <div className="playground-toolbar">
        <div className="endpoint-selector">
          <Server size={16} className="text-gold" />
          <span className="api-badge">C# Web API</span>
          <select
            value={selectedEndpoint.id}
            onChange={(e) => {
              const ep = endpoints.find((x) => x.id === e.target.value);
              setSelectedEndpoint(ep);
              setResponse(null);
            }}
          >
            {endpoints.map((ep) => (
              <option key={ep.id} value={ep.id}>
                {ep.method} {ep.url}
              </option>
            ))}
          </select>
        </div>

        <button
          className="btn-execute-api"
          onClick={() => executeApiCall()}
          disabled={loading}
        >
          {loading ? (
            <RefreshCw size={15} className="spin" />
          ) : (
            <Play size={15} />
          )}
          <span>Send Request</span>
        </button>
      </div>

      <p className="endpoint-desc">{selectedEndpoint.description}</p>

      {response && (
        <div className="api-response-panel">
          <div className="response-header">
            <span className={`status-pill ${response.statusClass}`}>
              <CheckCircle2 size={13} /> {response.status}
            </span>
            <span className="time-pill">
              <Clock size={13} /> {response.time}
            </span>
          </div>

          <div className="response-body">
            <div className="response-meta">
              <Terminal size={14} />
              <span>Response Headers</span>
            </div>
            <pre className="headers-block">
              {Object.entries(response.headers)
                .map(([k, v]) => `${k}: ${v}`)
                .join('\n')}
            </pre>

            <div className="response-meta">
              <span>Response Payload (JSON)</span>
            </div>
            <pre className="json-block">
              <code>{response.body}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApiPlayground;
