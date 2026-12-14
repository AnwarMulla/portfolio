import { useState } from 'react';
import { Layers, Server, Database, Code, ArrowRight, Play, CheckCircle2, RefreshCw } from 'lucide-react';

const pipelineSteps = [
  {
    id: 'frontend',
    step: '01. React 18 SPA Frontend',
    icon: <Code size={20} className="text-cyan" />,
    title: 'Client Layer',
    desc: 'React 18 SPA components, Vite build system, custom hooks and the responsive design system.',
    details: ['React Hooks & State', 'Async Fetch API', 'Responsive UI', 'Accessible motion'],
    tech: 'React 18 / Vite',
  },
  {
    id: 'dto',
    step: '02. REST API & DTO Contract',
    icon: <ArrowRight size={20} className="text-gold" />,
    title: 'Contract Layer',
    desc: 'JSON DTO models, HTTP status codes, CORS headers, and Swagger OpenAPI specification.',
    details: ['ContactMessage DTO', 'ProjectDto Model', 'SkillCategoryDto', 'ChatRequest & Response'],
    tech: 'HTTP / JSON DTO',
  },
  {
    id: 'backend',
    step: '03. ASP.NET Core 8 Web API',
    icon: <Server size={20} className="text-gold" />,
    title: 'Controller Layer',
    desc: 'C# Controller actions, Dependency Injection, System.Text.Json, and SOLID architecture.',
    details: ['ContactController.cs', 'ProjectsController.cs', 'SkillsController.cs', 'AiAssistantController.cs'],
    tech: 'C# / .NET 8.0',
  },
  {
    id: 'database',
    step: '04. SQL Server Data Store',
    icon: <Database size={20} className="text-purple" />,
    title: 'Persistence Layer',
    desc: 'SQL Server relational database, T-SQL queries, JSON store fallback, and stored procedures.',
    details: ['Relational Schemas', 'JSON Message Persistence', 'EF Core DbContext', 'T-SQL Queries'],
    tech: 'SQL Server / JSON Store',
  },
];

function ArchitectureVisualizer() {
  const [activeStep, setActiveStep] = useState(pipelineSteps[0]);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulatePulse = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 1800);
  };

  return (
    <div className="arch-visualizer-card glass-card">
      <div className="arch-header">
        <div className="arch-title">
          <Layers size={18} className="text-gold" />
          <h4>Full-Stack Architecture Pipeline (4-Tier System)</h4>
        </div>
        <button className="btn-sandbox" onClick={handleSimulatePulse} disabled={isSimulating}>
          {isSimulating ? <RefreshCw size={14} className="spin" /> : <Play size={14} />}
          <span>{isSimulating ? 'Simulating API Traffic...' : 'Simulate API Traffic'}</span>
        </button>
      </div>

      {/* 4-Tier Interactive Node Flow */}
      <div className="arch-pipeline-flow">
        {pipelineSteps.map((item, index) => (
          <div key={item.id} className="arch-pipeline-node-wrapper">
            <div
              className={`arch-node ${activeStep.id === item.id ? 'active' : ''} ${
                isSimulating ? 'pulse-active' : ''
              }`}
              onClick={() => setActiveStep(item)}
            >
              <div className="node-icon-wrapper">{item.icon}</div>
              <div className="node-info">
                <span className="node-step">{item.step}</span>
                <span className="node-title">{item.title}</span>
                <span className="node-tech-badge">{item.tech}</span>
              </div>
            </div>

            {index < pipelineSteps.length - 1 && (
              <div className={`arch-connector ${isSimulating ? 'simulating' : ''}`}>
                <div className="connector-line" />
                <div className="connector-pulse" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Active Layer Specs */}
      {activeStep && (
        <div className="arch-details-panel glass-card">
          <div className="details-panel-header">
            <div className="panel-title">
              {activeStep.icon}
              <h4>{activeStep.step} Details</h4>
            </div>
            <span className="panel-badge">{activeStep.tech}</span>
          </div>

          <p className="panel-desc">{activeStep.desc}</p>

          <div className="panel-specs-grid">
            {activeStep.details.map((detail, idx) => (
              <div key={idx} className="spec-item">
                <CheckCircle2 size={14} className="text-emerald" />
                <span>{detail}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ArchitectureVisualizer;
