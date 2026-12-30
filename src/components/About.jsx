import { useState } from 'react';
import { PROFILE_PHOTOS } from '../data/portfolioData';
import AnimatedContent from './AnimatedContent';
import ProfileCard from './ProfileCard';

export default function About() {
  const [photo, setPhoto] = useState(PROFILE_PHOTOS[0]);

  return (
    <section className="band about" id="about">
      <div className="wrap">
        <AnimatedContent
          className="about-head"
          distance={30}
          duration={0.75}
          threshold={0.12}
        >
          <div className="sh">
            <h2>About</h2>
          </div>
        </AnimatedContent>

        <AnimatedContent
          className="about-body"
          distance={40}
          tilt={10}
          duration={0.85}
          threshold={0.12}
        >
          <p>
            I am an enthusiastic and ambitious engineering student with a
            strong curiosity about technology, innovation, and the way things
            work. I enjoy exploring new ideas, understanding complex concepts,
            and continuously expanding my knowledge across different
            engineering and technological domains.
          </p>
          <p>
            I am someone who believes in learning by exploring, experimenting,
            and challenging myself beyond conventional boundaries. I have a
            keen interest in robotics, artificial intelligence, emerging
            technologies, automation, and the future of intelligent machines.
          </p>
          <p>
            I value creativity, critical thinking, problem-solving, and
            continuous self-improvement. I enjoy discovering new technologies,
            learning new skills, collaborating with like-minded people, and
            turning curiosity into knowledge.
          </p>
          <p>
            I believe that growth comes from staying curious, embracing
            challenges, and never stopping the learning process.
          </p>
          <p className="about-tagline">
            <strong>
              Curious by nature. Driven by innovation. Always evolving.
            </strong>
          </p>
        </AnimatedContent>

        <AnimatedContent
          className="about-photo"
          distance={40}
          tilt={10}
          duration={0.85}
          delay={0.1}
          threshold={0.12}
        >
          <div className="about-profile">
            <ProfileCard
              name="Thirunavukkarasu Veeramani"
              title="Robotics and Automation Engineer"
              handle="thirun30-dev"
              status="Final-year student"
              contactText="Contact"
              avatarUrl={photo}
              onContactClick={() =>
                document.getElementById('contact')?.scrollIntoView()
              }
            />
            {PROFILE_PHOTOS.length > 1 && (
              <div className="about-thumbs">
                {PROFILE_PHOTOS.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Show photo ${i + 1}`}
                    aria-pressed={photo === src}
                    onClick={() => setPhoto(src)}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
