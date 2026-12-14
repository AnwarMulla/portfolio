import { useState, useEffect } from 'react';
import { Palette, Check } from 'lucide-react';

const themes = [
  {
    id: 'gold',
    name: 'Golden Cyber',
    primary: '#e6c875',
    secondary: '#00f2fe',
    accentBg: '#121620',
  },
  {
    id: 'emerald',
    name: 'Emerald Matrix',
    primary: '#10b981',
    secondary: '#34d399',
    accentBg: '#0b1d16',
  },
  {
    id: 'purple',
    name: 'Nebula Purple',
    primary: '#a855f7',
    secondary: '#ec4899',
    accentBg: '#180f26',
  },
  {
    id: 'azure',
    name: 'Cobalt Azure',
    primary: '#3b82f6',
    secondary: '#06b6d4',
    accentBg: '#0f172a',
  },
];

function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState('gold');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('app-theme') || 'gold';
    applyTheme(saved);
  }, []);

  const applyTheme = (themeId) => {
    setCurrentTheme(themeId);
    localStorage.setItem('app-theme', themeId);

    const root = document.documentElement;
    if (themeId === 'emerald') {
      root.style.setProperty('--color-primary', '#10b981');
      root.style.setProperty('--color-primary-glow', 'rgba(16, 185, 129, 0.4)');
      root.style.setProperty('--color-secondary', '#34d399');
    } else if (themeId === 'purple') {
      root.style.setProperty('--color-primary', '#a855f7');
      root.style.setProperty('--color-primary-glow', 'rgba(168, 85, 247, 0.4)');
      root.style.setProperty('--color-secondary', '#ec4899');
    } else if (themeId === 'azure') {
      root.style.setProperty('--color-primary', '#3b82f6');
      root.style.setProperty('--color-primary-glow', 'rgba(59, 130, 246, 0.4)');
      root.style.setProperty('--color-secondary', '#06b6d4');
    } else {
      // gold default
      root.style.setProperty('--color-primary', '#e6c875');
      root.style.setProperty('--color-primary-glow', 'rgba(230, 200, 117, 0.35)');
      root.style.setProperty('--color-secondary', '#00f2fe');
    }
  };

  return (
    <div className="theme-switcher-wrapper">
      <button
        className="theme-switcher-trigger"
        onClick={() => setIsOpen(!isOpen)}
        title="Customize Color Theme"
        aria-label="Customize Color Theme"
      >
        <Palette size={20} />
      </button>

      {isOpen && (
        <div className="theme-picker-card glass-card">
          <div className="theme-picker-header">
            <span>Color Aesthetics</span>
            <button className="theme-close" onClick={() => setIsOpen(false)}>×</button>
          </div>
          <div className="theme-options-list">
            {themes.map((t) => (
              <button
                key={t.id}
                className={`theme-option-btn ${currentTheme === t.id ? 'active' : ''}`}
                onClick={() => applyTheme(t.id)}
              >
                <div className="theme-swatch" style={{ background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})` }} />
                <span className="theme-name">{t.name}</span>
                {currentTheme === t.id && <Check size={14} className="theme-check" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ThemeSwitcher;
