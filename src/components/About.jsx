import { useState } from 'react';
import {
  PROFILE_PHOTOS,
  PROJECTS,
  RESEARCH_ITEMS,
  SKILLS,
} from '../data/portfolioData';

// Counted from the site's own data so the numbers stay correct as it changes.
const STATS = [
  { value: PROJECTS.length + 1, label: 'robotics and software projects' },
  {
    value: RESEARCH_ITEMS.filter((item) => item.kind === 'Journal paper').length,
    label: 'journal paper on a ROS 2 warehouse AMR',
  },
  { value: SKILLS.length, label: 'tools across robotics, CAD, hardware and AI' },
];

const NOW = [
  ['Building', 'Nova-Bot, a ROS 2 differential-drive robot with LiDAR'],
  ['Simulating', 'the E.D.G.E. warehouse fleet with an LLM task planner'],
  ['Learning', 'NVIDIA Isaac Sim and reinforcement learning'],
  ['Studying', 'the IIT Madras online BS in Data Science'],
];
import { useTilt } from '../hooks/usePortfolioEffects';
import AnimatedContent from './AnimatedContent';
import GlareHover from './GlareHover';
import ProfileCard from './ProfileCard';

export default function About() {
  const tilt = useTilt(7);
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
            I&apos;m a final-year Robotics and Automation student at
            Rajalakshmi Engineering College, Chennai, and I work across the
            whole robot: the mechanical design, the electronics, and the
            software that makes it move by itself.
          </p>
          <p>
            Most of my work is on autonomous mobile robots for warehouses. I
            model chassis and mounts in SolidWorks, 3D-print them, wire up a
            Raspberry Pi, Arduino, encoders, an IMU and a LiDAR, and then bring
            the robot to life with ROS 2, SLAM and Nav2. I test everything in
            Gazebo first so the hardware only has to do what the simulation
            already proved.
          </p>
          <p>
            Lately I&apos;ve been working one level higher, on fleets. My
            E.D.G.E. project uses a local LLM to turn a plain-language request
            into a task plan that an AMR, a robot arm and a humanoid carry out
            together, with a safety gate checking every step. Next I&apos;m
            moving into NVIDIA Isaac Sim and reinforcement learning.
          </p>
          <p>
            Alongside the B.E., I&apos;m doing IIT Madras&apos;s online BS in
            Data Science, which feeds directly into the perception and AI side
            of my robots.
          </p>

          <div className="glance">
            <h3>At a glance</h3>
            <div className="glance-stats">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <h3>Right now</h3>
            <ul className="glance-now">
              {NOW.map(([verb, what]) => (
                <li key={verb}>
                  <span>
                    <b>{verb}</b> <small>{what}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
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

        <AnimatedContent
          className="about-side"
          distance={40}
          tilt={10}
          duration={0.85}
          delay={0.1}
          threshold={0.12}
        >
          <GlareHover
            width="100%"
            borderRadius="18px"
            glareColor="#ffffff"
            glareOpacity={0.25}
            glareSize={34}
            softness={0.7}
            variant="sheen"
            rimGlint
            style={{
              display: 'grid',
              placeItems: 'stretch',
              border: 0,
              boxShadow: '0 30px 50px -36px rgba(0, 0, 0, 0.5)',
            }}
          >
            <aside
              className="mission tilt"
              style={{ boxShadow: 'none' }}
              {...tilt}
            >
              <div className="z">
                <span>My mission</span>
                <q>
                  To engineer intelligent autonomous systems that make the
                  future of robotics more accessible, efficient and impactful.
                </q>
              </div>
              <div className="edu">
                <div>
                  <b>B.E. Robotics and Automation</b>
                  <small>
                    Rajalakshmi Engineering College, Chennai · 2023–2027 ·
                    CGPA 8.47
                  </small>
                </div>
                <div>
                  <b>BS in Data Science (online)</b>
                  <small>IIT Madras · in progress</small>
                </div>
                <div>
                  <b>Class XII (CBSE) · 86.4%</b>
                  <small>Velammal Bodhi Residential School · 2023</small>
                </div>
                <div>
                  <b>Class X (CBSE) · 83.4%</b>
                  <small>Sri Ramana Academy, Rajapalayam · 2021</small>
                </div>
              </div>
            </aside>
          </GlareHover>
        </AnimatedContent>
      </div>
    </section>
  );
}
