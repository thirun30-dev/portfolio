import { useState } from 'react';
import { ALL_PROJECTS } from '../data/portfolioData';
import AnimatedContent from './AnimatedContent';
import AccordionGallery from './AccordionGallery';
import ProjectDialog from './ProjectDialog';

const PANELS = ALL_PROJECTS.map((project) => ({
  image: project.image,
  alt: project.alt,
  label: project.title,
}));

export default function Projects() {
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const project = ALL_PROJECTS[active];

  return (
    <section className="band" id="projects">
      <div className="wrap">
        <AnimatedContent distance={36} tilt={10} duration={0.75} threshold={0.12}>
          <div className="sh">
            <div>
              <h2>Projects</h2>
              <p>
                Robots I have designed, built or simulated, from a single AMR up
                to a coordinated warehouse fleet. Hover or tab across the panels
                to browse, and click the open one for the full story, its 3D
                model and the code.
              </p>
            </div>
          </div>
        </AnimatedContent>

        <AnimatedContent distance={40} tilt={8} duration={0.85} threshold={0.1}>
          <div className="pj-show">
            <AccordionGallery
              className="pj-accordion"
              items={PANELS}
              defaultIndex={0}
              height={440}
              gap={10}
              radius={18}
              expandRatio={0.46}
              tilt={8}
              overlayColor="#050506"
              accentColor="#ffffff"
              onActiveChange={setActive}
              onActivePanelClick={setOpenIndex}
            />

            <article className="pj-info" aria-live="polite" key={project.title}>
              <span className={project.featured ? 'tag flag' : 'pj-info-st'}>
                {project.number} · {project.featured ? 'Featured project' : project.status}
              </span>
              <h3>{project.title}</h3>
              <p className="pj-info-cap">{project.caption}</p>
              <p>{project.description}</p>
              <div className="meta">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="pj-info-actions">
                <button type="button" className="see3d" onClick={() => setOpenIndex(active)}>
                  View details &amp; 3D
                </button>
                {project.link && (
                  <a href={project.link.href} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                )}
              </div>
            </article>
          </div>
        </AnimatedContent>
      </div>

      {openIndex !== null && (
        <ProjectDialog
          projects={ALL_PROJECTS}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}
