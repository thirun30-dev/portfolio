import { useCallback, useEffect, useState } from 'react';
import { RESUME_URL } from './Hero3D';

export function openResumeViewer() {
  window.dispatchEvent(new CustomEvent('open-resume'));
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function ResumeViewer() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState('scanning'); // 'scanning' | 'ready'

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setPhase(prefersReducedMotion() ? 'ready' : 'scanning');
    };
    window.addEventListener('open-resume', onOpen);
    return () => window.removeEventListener('open-resume', onOpen);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    let timer = 0;
    if (phase === 'scanning') {
      timer = window.setTimeout(() => setPhase('ready'), 620);
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, phase, close]);

  if (!open) return null;

  return (
    <div
      className="res-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Resume viewer"
      onClick={close}
    >
      <div
        className={`res-shell${phase === 'ready' ? ' is-ready' : ' is-scanning'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="res-corner res-corner--tl" aria-hidden="true" />
        <span className="res-corner res-corner--tr" aria-hidden="true" />
        <span className="res-corner res-corner--bl" aria-hidden="true" />
        <span className="res-corner res-corner--br" aria-hidden="true" />

        <header className="res-head">
          <div className="res-title">
            <span className={`res-dot${phase === 'ready' ? ' is-ready' : ''}`} aria-hidden="true" />
            <div>
              <strong>Thirunavukkarasu_Veeramani_Resume.pdf</strong>
              <small>
                {phase === 'scanning'
                  ? 'SCANNING DOSSIER // INITIALIZING PREVIEW'
                  : 'READY // VERIFIED PDF PREVIEW'}
              </small>
            </div>
          </div>
          <div className="res-actions">
            <a
              className="pill ghost sm"
              href={RESUME_URL}
              download="Thirunavukkarasu_Veeramani_Resume.pdf"
            >
              Download
            </a>
            <a
              className="pill ghost sm"
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open ↗
            </a>
            <button
              type="button"
              className="cert-modal-close"
              aria-label="Close resume viewer"
              onClick={close}
            >
              ×
            </button>
          </div>
        </header>

        <div className="res-stage">
          {phase === 'scanning' && (
            <div className="res-scanner" aria-live="polite">
              <div className="res-blueprint" aria-hidden="true">
                <div className="res-bp-bar res-bp-bar--title" />
                <div className="res-bp-bar res-bp-bar--sub" />
                <div className="res-bp-line" />
                <div className="res-bp-bar" />
                <div className="res-bp-bar res-bp-bar--short" />
                <div className="res-bp-bar" />
                <div className="res-bp-bar res-bp-bar--mid" />
                <div className="res-laser" />
              </div>
              <p className="res-scan-label">DECRYPTING RESUME…</p>
            </div>
          )}

          <iframe
            src={RESUME_URL}
            title="Thirunavukkarasu Veeramani Resume"
            className={`res-frame${phase === 'ready' ? ' is-ready' : ''}`}
          />
        </div>
      </div>
    </div>
  );
}
