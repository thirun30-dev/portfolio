import { useTilt } from '../hooks/usePortfolioEffects';
import AnimatedContent from './AnimatedContent';
import GlareHover from './GlareHover';

export default function CardsSection({ id, title, subtitle, items, altBg }) {
  const tilt = useTilt(7);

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
          {items.map((item, idx) => (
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
                className={`${item.blank ? 'blank ' : ''}tilt`}
                style={{ height: '100%' }}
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
              </article>
            </GlareHover>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
