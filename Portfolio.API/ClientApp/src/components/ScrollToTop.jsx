import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setScrollPercent(percent);
      setVisible(scrollTop > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // SVG circle dimensions
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (scrollPercent / 100) * circumference;

  return (
    <button
      className={`scroll-to-top ${visible ? 'visible' : ''}`}
      onClick={handleClick}
      aria-label="Scroll to top"
      id="scroll-to-top"
    >
      <svg className="scroll-progress-ring" width="52" height="52" viewBox="0 0 52 52">
        <circle
          className="scroll-progress-bg"
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          strokeWidth="2.5"
        />
        <circle
          className="scroll-progress-bar"
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </svg>
      <ArrowUp size={18} className="scroll-to-top-icon" />
    </button>
  );
}

export default ScrollToTop;
