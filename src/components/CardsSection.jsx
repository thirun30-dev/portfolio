import { useEffect, useState } from 'react';
import { useTilt } from '../hooks/usePortfolioEffects';
import AnimatedContent from './AnimatedContent';
import GlareHover from './GlareHover';

const isImageFile = (url) => /\.(png|jpe?g|webp|gif|svg)$/i.test(url || '');

function CertificateModal({ item, onClose }) {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  useEffect(() => {
    let active = true;
    setStatus('loading');
    fetch(item.certificate, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const type = res.headers.get('content-type') || '';
        if (res.ok && !type.includes('text/html')) {
          setStatus('ready');
        } else {
          setStatus('missing');
        }
      })
      .catch(() => {
        if (active) setStatus('missing');
      });
    return () => {
      active = false;
    };
  }, [item.certificate]);

  const fileName = item.certificate.split('/').pop();

  return (
    <div
      className="cert-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={onClose}
    >
      <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
        <header className="cert-modal-head">
          <div>
            <h3 id="cert-modal-title">{item.title}</h3>
            <small>{item.subtitle}</small>
          </div>
          <div className="cert-modal-actions">
            {status === 'ready' && (
              <a
                className="pill ghost sm"
                href={item.certificate}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open ↗
              </a>
            )}
            <button
              type="button"
              className="cert-modal-close"
              aria-label="Close certificate viewer"
              onClick={onClose}
            >
              ×
            </button>
          </div>
        </header>

        <div className="cert-modal-body">
          {status === 'loading' && (
            <p className="cert-modal-msg">Loading certificate…</p>
          )}
          {status === 'missing' && (
            <div className="cert-modal-msg">
              <p>Certificate file not added yet.</p>
              <small>
                Add it at <code>public/certificates/{fileName}</code> and it
                will appear here automatically.
              </small>
            </div>
          )}
          {status === 'ready' &&
            (isImageFile(item.certificate) ? (
              <img
                src={item.certificate}
                alt={`${item.title} certificate`}
                className="cert-modal-img"
              />
            ) : (
              <iframe
                src={item.certificate}
                title={`${item.title} certificate`}
                className="cert-modal-frame"
              />
            ))}
        </div>
      </div>
    </div>
  );
}

export default function CardsSection({ id, title, subtitle, items, altBg }) {
  const tilt = useTilt(7);
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section
      className="band"
      id={id}
      style={altBg ? { background: 'var(--card)' } : undefined}
    >
      <div className="wrap">
        <AnimatedContent
          distance={36}
          tilt={10}
          duration={0.75}
          threshold={0.12}
        >
          <div className="sh">
            <div>
              <h2>{title}</h2>
              <p>{subtitle}</p>
            </div>
          </div>
        </AnimatedContent>

        <AnimatedContent
          className="cards"
          stagger={0.09}
          distance={40}
          tilt={10}
          duration={0.8}
          threshold={0.1}
        >
          {items.map((item, idx) => {
            const hasCert = Boolean(item.certificate);
            return (
              <GlareHover
                key={`${item.title}-${idx}`}
                width="100%"
                height="100%"
                borderRadius="18px"
                glareColor="#ffffff"
                glareOpacity={item.blank ? 0.14 : 0.28}
                glareSize={30}
                softness={0.65}
                variant="streak"
                rimGlint={!item.blank}
                style={{
                  display: 'grid',
                  placeItems: 'stretch',
                  border: 0,
                }}
              >
                <article
                  className={`${item.blank ? 'blank ' : ''}${hasCert ? 'cert-card--clickable ' : ''}tilt`}
                  style={{ height: '100%' }}
                  role={hasCert ? 'button' : undefined}
                  tabIndex={hasCert ? 0 : undefined}
                  aria-label={
                    hasCert ? `View ${item.title} certificate` : undefined
                  }
                  onClick={hasCert ? () => setActiveCert(item) : undefined}
                  onKeyDown={
                    hasCert
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveCert(item);
                          }
                        }
                      : undefined
                  }
                  {...tilt}
                >
                  <span className="badge">{item.badge}</span>
                  <h3 className={item.blank ? 'todo' : undefined}>
                    {item.title}
                  </h3>
                  <small>{item.subtitle}</small>
                  {item.description && (
                    <p style={{ margin: 0, color: 'var(--mute)' }}>
                      {item.description}
                    </p>
                  )}
                  {hasCert && (
                    <span className="cert-hint">View certificate ↗</span>
                  )}
                </article>
              </GlareHover>
            );
          })}
        </AnimatedContent>
      </div>

      {activeCert && (
        <CertificateModal
          item={activeCert}
          onClose={() => setActiveCert(null)}
        />
      )}
    </section>
  );
}
