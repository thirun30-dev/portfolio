import { useState } from 'react';
import { SKILLS } from '../data/portfolioData';
import AnimatedContent from './AnimatedContent';
import GlareHover from './GlareHover';
import LogoLoop from './LogoLoop';

const DARK_HOVER_OVERRIDES = {
  'ROS 2': '#7dd3fc',
  'Ollama / local LLMs': '#fafafa',
  'System integration': '#cbd5e1',
};

function SkillIcon({ skill }) {
  if (skill.si) {
    return <i className={`si si-${skill.si}`} aria-hidden="true" />;
  }
  return <b aria-hidden="true">{skill.monogram}</b>;
}

const TECH_LOGOS = SKILLS.map((skill, index) => ({
  title: skill.name,
  index,
  hoverColor: DARK_HOVER_OVERRIDES[skill.name] || skill.color,
  node: skill.si ? (
    <i className={`si si-${skill.si}`} aria-hidden="true" />
  ) : (
    <span className="sk-loop-badge" aria-hidden="true">
      <span>{skill.monogram}</span>
    </span>
  ),
}));

// Wraps each logo so hovering or clicking it can tell us which skill it is.
const renderLogo = (item) => (
  <span className="logoloop__node sk-pick" data-skill={item.index}>
    {item.node}
  </span>
);

const skillFromEvent = (event) => {
  const el = event.target.closest?.('.logoloop__item');
  const pick = el?.querySelector('[data-skill]');
  return pick ? Number(pick.dataset.skill) : null;
};

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSkill = SKILLS[activeIndex];

  const pick = (event) => {
    const index = skillFromEvent(event);
    if (index !== null) setActiveIndex(index);
  };

  return (
    <section className="band skills" id="skills">
      <div className="wrap">
        <AnimatedContent
          distance={36}
          tilt={10}
          duration={0.75}
          threshold={0.12}
        >
          <div className="sh">
            <div>
              <h2>Skills</h2>
              <p>
                Hover over or tap any logo to see what I use it for and where.
              </p>
            </div>
          </div>
        </AnimatedContent>

        <div className="sk-loop" onPointerOver={pick} onClick={pick}>
          <LogoLoop
            logos={TECH_LOGOS}
            renderItem={renderLogo}
            speed={85}
            direction="left"
            logoHeight={36}
            gap={48}
            hoverSpeed={0}
            scaleOnHover
            magnify={0.35}
            muted={0.4}
            labels="below"
            fadeOut
            fadeOutWidth={0.1}
            ariaLabel="Tech stack"
          />
        </div>

        <GlareHover
          className="sk-detail"
          width="100%"
          borderRadius="18px"
          glareColor="#ffffff"
          glareOpacity={0.22}
          glareSize={32}
          softness={0.7}
          variant="sheen"
          rimGlint
          style={{ display: 'grid', placeItems: 'stretch', border: 0 }}
        >
          <aside className="dt" aria-live="polite">
            <div className="hd" key={activeSkill.name}>
              <span className="ic" style={{ color: activeSkill.color }}>
                <SkillIcon skill={activeSkill} />
              </span>
              <div>
                <h3>{activeSkill.name}</h3>
                <small>
                  {activeSkill.category}
                  {activeSkill.learning ? ' · learning now' : ''}
                </small>
              </div>
            </div>
            <p>{activeSkill.description}</p>
            <div>
              <small>Used in</small>
              <ul>
                {activeSkill.usedIn.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </GlareHover>

        <p className="note2">
          Logos from the open-source Simple Icons set; SolidWorks shows its
          maker, Dassault Systèmes.
        </p>
      </div>
    </section>
  );
}
