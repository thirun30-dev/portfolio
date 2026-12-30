import { useEffect, useRef, useState } from 'react';
import AnimatedContent from './AnimatedContent';
import { createRobotScene } from './heroRobot';
import { openResumeViewer } from './ResumeViewer';
import { asset } from '../data/portfolioData';


export const RESUME_URL = asset('resume/Thirunavukkarasu_Veeramani_Resume.pdf');

// Facts taken from the resume.
const FACTS = [
  ['8.45', 'CGPA · B.E. Robotics'],
  ['4', 'hackathon & contest wins'],
  ['1', 'journal paper'],
  ['11', 'certifications'],
];

export default function Hero3D() {
  const stageRef = useRef(null);
  const nameRef = useRef(null);
  const [unavailable, setUnavailable] = useState(false);

  // Tilt the 3D name toward the pointer; its extrusion follows the tilt.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const el = nameRef.current;
    let frame = 0;
    const onMove = (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--tx', x.toFixed(3));
        el.style.setProperty('--ty', y.toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  useEffect(() => {
    try {
      return createRobotScene(stageRef.current);
    } catch {
      setUnavailable(true);
      return undefined;
    }
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-halo" aria-hidden="true" />
      <div className="hero-orbit" aria-hidden="true" />
      <div className="hero-scene">
        {/* The name sits behind the robot: the canvas is transparent around it. */}
        <AnimatedContent className="hero-name-wrap" trigger="mount" distance={30} duration={1} blur={8}>
          <h1 className="hero-name" ref={nameRef} data-text="Thirunavukkarasu">
            Thirunavukkarasu
          </h1>
        </AnimatedContent>
        <div
          className="hero-stage"
          ref={stageRef}
          role="img"
          aria-label="3D render of a white and black humanoid robot with a glowing ring-light head"
        >
          {unavailable && <div className="fallback">3D view unavailable here</div>}
        </div>
      </div>

      <AnimatedContent className="hero-title" trigger="mount" distance={24} duration={0.9} blur={6}>
        <p>Robotics &amp; Automation Engineer</p>
      </AnimatedContent>

      <AnimatedContent className="hero-intro" trigger="mount" delay={0.3} distance={24} duration={0.8}>
        <p className="hero-status">
          <span className="hero-dot" /> Open to roles · graduating 2027
        </p>
        <p>
          Final-year Robotics and Automation student at Rajalakshmi Engineering
          College and IIT Madras Data Science scholar, building robots end to
          end, from SolidWorks to ROS 2 and LLM task planning.
        </p>
        <div className="btns">
          <a className="pill" href="#projects">
            Explore projects
          </a>
          <a
            className="pill ghost"
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              openResumeViewer();
            }}
          >
            Resume ↗
          </a>
        </div>
      </AnimatedContent>

      <ul className="hero-facts" aria-label="Highlights">
        {FACTS.map(([value, label]) => (
          <li key={label}>
            <b>{value}</b> {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
