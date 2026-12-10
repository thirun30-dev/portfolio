import { useEffect, useRef } from 'react';
import { NAV_LINKS } from '../data/portfolioData';
import StarBorder from './StarBorder';

export default function Navbar({ activeId, progress }) {
  const navRef = useRef(null);

  // When the links scroll sideways (phones), keep the current one in view.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector('a.on');
    if (!nav || !link || nav.scrollWidth <= nav.clientWidth) return;
    const left = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    nav.scrollTo({ left, behavior: 'smooth' });
  }, [activeId]);

  return (
    <header className="top">
      <StarBorder
        as="div"
        className="nav-shell"
        color="#ffffff"
        trailColor="#ffffff"
        duration={6}
        stars={2}
        trailLength={0.28}
        thickness={1.2}
        radius={16}
        glow={0.75}
        sparkle
        hover="brighten"
        clickPulse
        theme="dark"
        backgroundColor="rgba(12, 12, 15, 0.82)"
        borderColor="rgba(255, 255, 255, 0.12)"
        textColor="#fafafa"
      >
        <div className="wrap">
          <a className="mark" href="#home">
            <b>TK</b>
            <span>Thirunavukkarasu</span>
          </a>
          <nav aria-label="Sections" id="nav" ref={navRef}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={activeId === link.id ? 'on' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="prog-track" aria-hidden="true">
          <div
            className="prog"
            id="prog"
            style={{ width: `${progress}%` }}
          />
        </div>
      </StarBorder>
    </header>
  );
}
