import { useCallback, useEffect, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const hasFinePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * Returns pointer event handlers that apply a 3D perspective tilt and spotlight
 * CSS variables (--mx, --my) when fine pointer motion is allowed.
 */
export function useTilt(maxDeg = 7) {
  const onPointerMove = useCallback(
    (e) => {
      if (!hasFinePointer() || prefersReducedMotion()) return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * maxDeg}deg) rotateY(${(x - 0.5) * maxDeg}deg) translateZ(6px)`;
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
    },
    [maxDeg]
  );

  const onPointerLeave = useCallback((e) => {
    e.currentTarget.style.transform = '';
  }, []);

  return { onPointerMove, onPointerLeave };
}

/**
 * Tracks scroll progress percentage (0-100) and the currently visible section ID.
 */
export function useNavigationState() {
  const [activeId, setActiveId] = useState('home');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((section) => io.observe(section));

    const handleScroll = () => {
      const el = document.documentElement;
      const scrollable = el.scrollHeight - el.clientHeight;
      setProgress(scrollable > 0 ? (el.scrollTop / scrollable) * 100 : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return { activeId, progress };
}
