import { useTilt } from '../hooks/usePortfolioEffects';
import AnimatedContent from './AnimatedContent';
import ClickSpark from './ClickSpark';
import { RESUME_URL } from './Hero3D';
import { openResumeViewer } from './ResumeViewer';
import GlareHover from './GlareHover';

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2" />
    </svg>
  );
}

function ResumeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <line x1="10" y1="9" x2="8" y2="9" />
    </svg>
  );
}

const LINKEDIN = 'https://www.linkedin.com/in/thirunavukkarasu-veeramani-140b6a317';
const EMAIL = 'thirusriram3012@gmail.com';

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export default function Contact() {
  const tilt = useTilt(7);

  return (
    <section className="band contact" id="contact">
      <div className="wrap">
        <AnimatedContent
          direction="horizontal"
          reverse
          distance={40}
          duration={0.8}
          threshold={0.12}
        >
          <h2>Let&apos;s build something autonomous.</h2>
          <p>
            I&apos;m graduating in 2027 and looking for robotics, automation and
            ROS 2 roles, internships included. Based in Chennai, open to
            Bangalore or anywhere in India.
          </p>

          <ClickSpark
            sparkColor={['#ffffff', '#d1d5db', '#9ca3af']}
            shape="star"
            sparkCount={10}
            sparkSize={14}
            sparkRadius={36}
            duration={520}
            easing="spring"
            glow={0.35}
            ring
            style={{ width: 'auto', height: 'auto', marginTop: '24px' }}
          >
            <div className="social-links" role="group" aria-label="Profile and resume links">
              <a
                className="social-btn"
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer noopener"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
              <a className="social-btn" href={`mailto:${EMAIL}`}>
                <MailIcon />
                <span>Email</span>
              </a>
              <a
                className="social-btn"
                href="https://github.com/thirun30-dev"
                target="_blank"
                rel="noreferrer noopener"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
              <a
                className="social-btn"
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  openResumeViewer();
                }}
              >
                <ResumeIcon />
                <span>Resume</span>
              </a>
            </div>
          </ClickSpark>
        </AnimatedContent>

        <AnimatedContent
          direction="horizontal"
          distance={40}
          duration={0.8}
          delay={0.1}
          threshold={0.12}
        >
          <GlareHover
            width="100%"
            borderRadius="12px"
            glareColor="#ffffff"
            glareOpacity={0.28}
            glareSize={28}
            softness={0.6}
            variant="streak"
            rimGlint
            style={{
              display: 'grid',
              placeItems: 'stretch',
              border: 0,
              boxShadow: '10px 10px 0 rgba(255, 255, 255, 0.1)',
            }}
          >
            <div
              className="tb tilt"
              style={{ boxShadow: 'none' }}
              aria-label="Contact details"
              {...tilt}
            >
              <a href="https://github.com/thirun30-dev">
                <span>GitHub</span>
                <b>github.com/thirun30-dev ↗</b>
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer noopener">
                <span>LinkedIn</span>
                <b>thirunavukkarasu-veeramani ↗</b>
              </a>
              <a href={`mailto:${EMAIL}`}>
                <span>Email</span>
                <b>{EMAIL}</b>
              </a>
              <div>
                <span>Location</span>
                <b>Chennai, India</b>
              </div>
            </div>
          </GlareHover>
        </AnimatedContent>
      </div>
    </section>
  );
}
