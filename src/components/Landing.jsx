import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import SplitFlapText from './SplitFlapText';

// Intro screen: a split-flap board boots the robot, then a glowing ring opens
// like an iris from the robot's head and reveals the home page underneath.

const WORDS = ['INITIALIZING', 'ATLAS ONLINE'];
const BOARD_MS = 3400; // both phrases flipped in, plus a short hold

export default function Landing({ onDone }) {
  const rootRef = useRef(null);
  const contentRef = useRef(null);
  const ringRef = useRef(null);
  const [opening, setOpening] = useState(false);
  const startedRef = useRef(false);
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const open = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    setOpening(true);

    const root = rootRef.current;
    if (reduced) {
      gsap.to(root, { opacity: 0, duration: 0.3, onComplete: onDone });
      return;
    }

    // Centre the iris on the robot's ring head (43% down the hero stage).
    const stage = document.querySelector('.hero-stage');
    const rect = stage?.getBoundingClientRect();
    const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const cy = rect ? rect.top + rect.height * 0.433 : window.innerHeight * 0.43;
    const headR = rect ? Math.max(28, rect.height * 0.083) : 70;
    const farR = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy)) + 40;

    const iris = { r: 0 };
    const apply = () => {
      root.style.setProperty('--r', `${iris.r}px`);
      ringRef.current.style.width = `${iris.r * 2}px`;
      ringRef.current.style.height = `${iris.r * 2}px`;
    };
    root.style.setProperty('--cx', `${cx}px`);
    root.style.setProperty('--cy', `${cy}px`);
    gsap.set(ringRef.current, { left: cx, top: cy });
    apply();

    gsap
      .timeline({ onComplete: onDone })
      .to(contentRef.current, { opacity: 0, y: -16, duration: 0.35, ease: 'power2.in' })
      .to(ringRef.current, { opacity: 1, duration: 0.2 }, '<0.15')
      .to(iris, { r: headR, duration: 0.55, ease: 'power3.out', onUpdate: apply })
      .to(iris, { r: farR, duration: 1.05, ease: 'expo.in', onUpdate: apply }, '+=0.25')
      .to(ringRef.current, { opacity: 0, duration: 0.3 }, '-=0.3');
  }, [onDone, reduced]);

  // Open on its own once the board has finished.
  useEffect(() => {
    const timer = window.setTimeout(open, reduced ? 900 : BOARD_MS);
    return () => window.clearTimeout(timer);
  }, [open, reduced]);

  // Enter, Space or Escape skips ahead.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
    <div
      ref={rootRef}
      className={`landing${opening ? ' is-opening' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome"
    >
      <div ref={contentRef} className="landing-inner">
        <p className="landing-eyebrow">TK · Robotics &amp; Automation</p>
        <SplitFlapText
          className="landing-board"
          words={WORDS}
          loop={false}
          padTo={12}
          align="center"
          order="left"
          charset="alphanumeric"
          flipDuration={0.09}
          stagger={0.035}
          flipsPerChar={6}
          cycleDelay={900}
          tileStyle="board"
          tileColor="#141518"
          textColor="#f4f6f8"
          glare={0.35}
          depth={0.6}
          tileRadius={6}
          gap="clamp(3px, 0.7vw, 7px)"
          fontSize="clamp(22px, 6.2vw, 64px)"
          intro
        />
        <div className="landing-bar" aria-hidden="true">
          <span style={{ animationDuration: `${reduced ? 900 : BOARD_MS}ms` }} />
        </div>
        <button type="button" className="pill ghost sm landing-skip" onClick={open}>
          Enter ↵
        </button>
      </div>
    </div>
    {/* Outside the masked overlay, so the ring is never cut by its own hole. */}
    <div ref={ringRef} className="landing-ring" aria-hidden="true" />
    </>
  );
}
