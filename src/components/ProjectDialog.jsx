import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { GITHUB_PROFILE } from '../data/portfolioData';
import './ProjectDialog.css';

// Loaded on first use so the 3D libraries don't slow down the initial page.
const ModelViewer = lazy(() => import('./ModelViewer'));

class ViewerBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? (
      <p className="p3d-status">The 3D model could not be loaded.</p>
    ) : (
      this.props.children
    );
  }
}

function Viewer({ project, view }) {
  const [loaded, setLoaded] = useState(false);

  if (view === 'video' && project.video) {
    return (
      <video
        className="pd-img"
        src={project.video}
        poster={project.image}
        controls
        playsInline
        autoPlay
        muted
        loop
      />
    );
  }
  if (view === 'image' || !project.model) {
    return <img className="pd-img" src={project.image} alt={project.alt || ''} />;
  }
  return (
    <>
      {!loaded && <p className="p3d-status">Loading 3D model…</p>}
      <ViewerBoundary>
        <Suspense fallback={null}>
          <ModelViewer
            url={project.model}
            width="100%"
            height="100%"
            environment="studio"
            autoRotate
            onModelLoaded={() => setLoaded(true)}
          />
        </Suspense>
      </ViewerBoundary>
    </>
  );
}

export default function ProjectDialog({ projects, index, onIndexChange, onClose }) {
  const ref = useRef(null);
  const [view, setView] = useState('3d');
  const project = projects[index];
  const activeView = view === 'video' && !project.video ? '3d' : view;
  const go = (step) => onIndexChange((index + step + projects.length) % projects.length);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };

  return (
    <dialog
      ref={ref}
      className="p3d pd"
      aria-label={project.title}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <div className="pd-grid">
        <div className="pd-media">
          <div className="pd-tabs" role="group" aria-label="View">
            <button type="button" aria-pressed={activeView === '3d'} onClick={() => setView('3d')}>
              3D model
            </button>
            <button type="button" aria-pressed={activeView === 'image'} onClick={() => setView('image')}>
              Image
            </button>
            {project.video && (
              <button type="button" aria-pressed={activeView === 'video'} onClick={() => setView('video')}>
                Video
              </button>
            )}
          </div>
          <div className="p3d-stage">
            <Viewer key={`${project.title}-${activeView}`} project={project} view={activeView} />
          </div>
          {activeView === '3d' && (
            <p className="p3d-hint">
              Drag to rotate · pinch or Ctrl/⌘ + scroll to zoom · double-click to reset
            </p>
          )}
        </div>

        <div className="pd-info">
          <header className="p3d-hd">
            <span className="pd-kicker">
              {project.number} · {project.status}
            </span>
            <button type="button" className="p3d-close" onClick={() => ref.current.close()}>
              Close ✕
            </button>
          </header>
          <h3>{project.title}</h3>
          <p className="pd-caption">{project.caption}</p>
          <p>{project.description}</p>
          {project.role && <p>{project.role}</p>}

          {project.tools.length > 0 && (
            <div>
              <small>Tools used</small>
              <div className="meta">
                {project.tools.map((tool) => (
                  <span key={tool} className="tag">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}
          <div>
            <small>Topics</small>
            <div className="meta">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pd-links">
            {project.link ? (
              <a className="see3d" href={project.link.href} target="_blank" rel="noreferrer">
                View on GitHub ↗
              </a>
            ) : (
              <a className="p3d-close" href={GITHUB_PROFILE} target="_blank" rel="noreferrer">
                More on my GitHub ↗
              </a>
            )}
          </div>

          <nav className="pd-nav" aria-label="Other projects">
            <button type="button" className="p3d-close" onClick={() => go(-1)}>
              ← {projects[(index - 1 + projects.length) % projects.length].title}
            </button>
            <button type="button" className="p3d-close" onClick={() => go(1)}>
              {projects[(index + 1) % projects.length].title} →
            </button>
          </nav>
        </div>
      </div>
    </dialog>
  );
}
