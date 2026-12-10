import { RESEARCH_ITEMS } from '../data/portfolioData';
import AnimatedContent from './AnimatedContent';

export default function Research() {
  return (
    <section className="band research" id="research">
      <div className="wrap">
        <AnimatedContent
          distance={36}
          tilt={10}
          duration={0.75}
          threshold={0.12}
        >
          <div className="sh">
            <div>
              <h2>Research</h2>
              <p>Publications and technical experiments.</p>
            </div>
          </div>
        </AnimatedContent>

        <AnimatedContent
          className="tlx"
          stagger={0.08}
          distance={36}
          tilt={8}
          duration={0.75}
          threshold={0.1}
        >
          {RESEARCH_ITEMS.map((item) => (
            <details
              key={item.title}
              className="rs"
              open={item.defaultOpen || undefined}
            >
              <summary>
                <span className="k">{item.kind}</span>
                <h3>{item.title}</h3>
              </summary>
              <div className="bd">
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {item.todo && <p className="todo">{item.todo}</p>}
              </div>
            </details>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
