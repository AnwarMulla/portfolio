import { useMemo } from 'react';

function ParticleBackground() {
  const particles = useMemo(() => {
    return Array.from({ length: 75 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2.8 + 1.2, // Tiny golden particles
      duration: Math.random() * 18 + 12, // Smooth upward speed
      delay: Math.random() * 15,
      opacity: Math.random() * 0.6 + 0.3,
      color: [
        'rgba(255, 215, 0, 0.8)',   // Pure Gold
        'rgba(245, 175, 55, 0.75)',  // Golden Amber
        'rgba(255, 224, 130, 0.85)', // Light Golden Sparkle
        'rgba(255, 193, 7, 0.7)',    // Bright Amber
      ][Math.floor(Math.random() * 4)],
      boxShadow: '0 0 8px rgba(245, 175, 55, 0.9), 0 0 14px rgba(255, 215, 0, 0.6)',
    }));
  }, []);

  return (
    <div className="particles-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            boxShadow: p.boxShadow,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
}

export default ParticleBackground;
