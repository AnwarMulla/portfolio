import { useEffect, useRef, useCallback } from 'react';

function CursorEffect() {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const bubblesContainerRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);
  const lastBubbleTime = useRef(0);

  const colors = [
    'rgba(59, 130, 246, 0.6)',
    'rgba(139, 92, 246, 0.5)',
    'rgba(6, 182, 212, 0.5)',
    'rgba(16, 185, 129, 0.4)',
    'rgba(244, 63, 94, 0.4)',
    'rgba(245, 158, 11, 0.4)',
  ];

  const spawnBubble = useCallback((x, y) => {
    const container = bubblesContainerRef.current;
    if (!container) return;

    const bubble = document.createElement('div');
    bubble.className = 'cursor-bubble';

    const size = Math.random() * 14 + 4;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const offsetX = (Math.random() - 0.5) * 30;
    const offsetY = (Math.random() - 0.5) * 30;
    const duration = Math.random() * 800 + 600;

    bubble.style.cssText = `
      position: fixed;
      left: ${x + offsetX}px;
      top: ${y + offsetY}px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: 50%;
      pointer-events: none;
      z-index: 9998;
      box-shadow: 0 0 ${size * 2}px ${color};
      animation: cursor-bubble-pop ${duration}ms ease-out forwards;
    `;

    container.appendChild(bubble);

    setTimeout(() => {
      if (bubble.parentNode) {
        bubble.parentNode.removeChild(bubble);
      }
    }, duration);
  }, []);

  useEffect(() => {
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      if (dot) {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
      }

      // Spawn bubbles with throttle
      const now = Date.now();
      if (now - lastBubbleTime.current > 40) {
        lastBubbleTime.current = now;
        spawnBubble(e.clientX, e.clientY);
      }
    };

    const animateRing = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.15;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.15;

      if (ring) {
        ring.style.left = `${ringPos.current.x}px`;
        ring.style.top = `${ringPos.current.y}px`;
      }

      rafId.current = requestAnimationFrame(animateRing);
    };

    const handleMouseDown = () => {
      if (dot) dot.classList.add('clicking');
      if (ring) ring.classList.add('clicking');
      // Burst of bubbles on click
      for (let i = 0; i < 8; i++) {
        setTimeout(() => spawnBubble(mousePos.current.x, mousePos.current.y), i * 20);
      }
    };

    const handleMouseUp = () => {
      if (dot) dot.classList.remove('clicking');
      if (ring) ring.classList.remove('clicking');
    };

    const handleMouseEnterLink = () => {
      if (dot) dot.classList.add('hovering');
      if (ring) ring.classList.add('hovering');
    };

    const handleMouseLeaveLink = () => {
      if (dot) dot.classList.remove('hovering');
      if (ring) ring.classList.remove('hovering');
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    // Track hover on interactive elements
    const interactiveSelectors = 'a, button, input, textarea, .glass-card, .social-link, .tech-tag, .project-link';
    const addHoverListeners = () => {
      document.querySelectorAll(interactiveSelectors).forEach((el) => {
        el.addEventListener('mouseenter', handleMouseEnterLink);
        el.addEventListener('mouseleave', handleMouseLeaveLink);
      });
    };

    addHoverListeners();
    // Re-attach on DOM changes
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    rafId.current = requestAnimationFrame(animateRing);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(rafId.current);
      observer.disconnect();
    };
  }, [spawnBubble]);

  return (
    <>
      <div className="cursor-dot" ref={cursorDotRef}></div>
      <div className="cursor-ring" ref={cursorRingRef}></div>
      <div className="cursor-bubbles" ref={bubblesContainerRef}></div>
    </>
  );
}

export default CursorEffect;
