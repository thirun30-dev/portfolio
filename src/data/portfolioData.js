// Public files live under the site's base path (e.g. /portfolio/ on GitHub Pages).
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const NAV_LINKS = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#certifications', id: 'certifications', label: 'Certifications' },
  { href: '#achievements', id: 'achievements', label: 'Achievements' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export const SKILLS = [
  // Robotics and autonomy
  {
    name: 'ROS 2 (Jazzy & Humble)',
    category: 'Robotics and autonomy',
    si: 'ros',
    color: '#22314E',
    level: 90,
    usedIn: ['BUMBLEB AMR', 'Nova-Bot'],
    description:
      'Nodes, topics, actions, launch files and drivers across ROS 2 Jazzy and Humble.',
  },
  {
    name: 'Nav2',
    category: 'Robotics and autonomy',
    monogram: 'N2',
    color: '#1b6ac9',
    level: 85,
    usedIn: ['BUMBLEB AMR', 'Nova-Bot'],
    description:
      'Path planning, costmaps and autonomous navigation to goals across warehouse maps.',
  },
  {
    name: 'SLAM Toolbox',
    category: 'Robotics and autonomy',
    monogram: 'SL',
    color: '#0f8a6a',
    level: 80,
    usedIn: ['BUMBLEB AMR', 'Nova-Bot'],
    description:
      '2D occupancy-grid mapping and localisation from LiDAR scans with SLAM Toolbox.',
  },
  {
    name: 'URDF',
    category: 'Robotics and autonomy',
    monogram: 'UR',
    color: '#4f46e5',
    level: 80,
    usedIn: ['Nova-Bot', '18-DOF humanoid'],
    description:
      'Robot description models defining links, joints, sensors and inertia frames.',
  },
  {
    name: 'Gazebo',
    category: 'Robotics and autonomy',
    monogram: 'Gz',
    color: '#e86a1a',
    level: 78,
    usedIn: ['Nova-Bot'],
    description:
      'Physics simulation to validate robot kinematics, sensors and navigation before hardware.',
  },
  {
    name: 'RViz',
    category: 'Robotics and autonomy',
    monogram: 'Rv',
    color: '#7a3fd1',
    level: 80,
    usedIn: ['BUMBLEB AMR', 'Nova-Bot'],
    description:
      'Real-time visualisation of TF trees, maps, planned paths, LiDAR scans and robot state.',
  },
  {
    name: 'Web dashboards',
    category: 'Robotics and autonomy',
    monogram: 'WD',
    color: '#0369a1',
    level: 72,
    usedIn: ['BUMBLEB AMR'],
    description:
      'Browser interfaces for live mapping, sending navigation goals and triggering emergency stops.',
  },

  // Embedded systems and control
  {
    name: 'ESP32 & ESP32-S3',
    category: 'Embedded systems and control',
    si: 'espressif',
    color: '#E7352C',
    level: 78,
    usedIn: ['Embedded robotics builds'],
    description:
      'Wireless microcontroller firmware, sensor interfacing and real-time robot control.',
  },
  {
    name: 'Arduino',
    category: 'Embedded systems and control',
    si: 'arduino',
    color: '#00878F',
    level: 82,
    usedIn: ['Nova-Bot'],
    description:
      'Low-level motor control, encoder reading and serial communication with ROS 2 hosts.',
  },
  {
    name: 'Raspberry Pi 4 & 5',
    category: 'Embedded systems and control',
    si: 'raspberrypi',
    color: '#A22846',
    level: 80,
    usedIn: ['BUMBLEB AMR', 'Nova-Bot'],
    description:
      'Onboard single-board computers running Ubuntu, ROS 2 and navigation stacks.',
  },
  {
    name: 'IMU & motion sensors',
    category: 'Embedded systems and control',
    monogram: 'IM',
    color: '#15803d',
    level: 76,
    usedIn: ['Nova-Bot'],
    description:
      'Orientation and angular-velocity sensing (e.g. MPU9250) fused into robot odometry.',
  },

  // Programming and software tools
  {
    name: 'Python',
    category: 'Programming and software tools',
    si: 'python',
    color: '#3776AB',
    level: 85,
    usedIn: ['BUMBLEB AMR', 'Nova-Bot'],
    description:
      'ROS 2 nodes, custom wheel-base and LiDAR drivers, automation and tooling.',
  },
  {
    name: 'C++ (Arduino)',
    category: 'Programming and software tools',
    si: 'cplusplus',
    color: '#00599C',
    level: 78,
    usedIn: ['Nova-Bot'],
    description:
      'Embedded firmware for real-time motor control, encoders and sensor loops.',
  },
  {
    name: 'SQL',
    category: 'Programming and software tools',
    monogram: 'SQ',
    color: '#0e7490',
    level: 70,
    usedIn: ['Database & dashboard work'],
    description:
      'Designing and querying relational databases for robotics data and dashboards.',
  },
  {
    name: 'Linux (Ubuntu)',
    category: 'Programming and software tools',
    si: 'ubuntu',
    color: '#E95420',
    level: 82,
    usedIn: ['BUMBLEB AMR', 'Nova-Bot'],
    description:
      'Daily operating system for ROS 2 development, simulation and embedded boards.',
  },
  {
    name: 'Git',
    category: 'Programming and software tools',
    si: 'git',
    color: '#F03C2E',
    level: 75,
    usedIn: ['nova_ws on GitHub'],
    description:
      'Version control, branching and collaboration across robotics workspaces.',
  },
  {
    name: 'GitHub',
    category: 'Programming and software tools',
    si: 'github',
    color: '#181717',
    level: 75,
    usedIn: ['nova_ws on GitHub'],
    description:
      'Hosting repositories, documentation and releases for open robotics projects.',
  },

  // Mechanical design and manufacturing
  {
    name: 'SolidWorks',
    category: 'Mechanical design and manufacturing',
    si: 'dassaultsystemes',
    color: '#005386',
    level: 84,
    usedIn: ['BUMBLEB AMR', 'Nova-Bot', '18-DOF humanoid'],
    description:
      'Chassis, structural and motor mounts, plus humanoid joints and actuator mounts.',
  },
  {
    name: '3D printing',
    category: 'Mechanical design and manufacturing',
    monogram: '3D',
    color: '#c2410c',
    level: 76,
    usedIn: ['Nova-Bot', '18-DOF humanoid'],
    description:
      'Rapid prototyping of enclosures, brackets and structural mounts from CAD.',
  },
];

export const FEATURED_PROJECT = {
  number: '01',
  title: 'BUMBLEB AMR',
  status: 'Completed',
  description:
    "An autonomous mobile robot for moving goods around a warehouse. It maps the floor, plans its own route between docks and avoids obstacles on the way, while an operator sends missions and watches the robot's position and status live from a web dashboard.",
  role:
    'What I worked on: the ROS 2 navigation stack, the mapping and localisation setup, and the browser dashboard that connects the operator to the robot.',
  tags: ['ROS 2', 'Nav2', 'SLAM', 'Web dashboard', 'Warehouse transport'],
};

export const PROJECTS = [
  {
    title: 'Nova-Bot',
    status: 'Completed',
    description:
      "A differential-drive robot I built as a hands-on learning platform. A Raspberry Pi 5 runs ROS 2 while an Arduino Nano drives two 550 RPM encoder motors through a TB6612FNG driver. Wheel encoders and an MPU9250 IMU give odometry, and an RPLidar A1M8 maps the room. The chassis and enclosure are designed in CAD and 3D-printed, and the full robot was simulated in Gazebo first.",
    tags: ['ROS 2', 'Differential drive', 'LiDAR', '3D printing'],
    link: {
      label: 'github.com/thirun30-dev/nova_ws',
      href: 'https://github.com/thirun30-dev/nova_ws',
    },
  },
  {
    title: '18-DOF humanoid',
    status: 'Ongoing',
    description:
      "A humanoid with 18 degrees of freedom across its legs, arms and torso. I'm working through the mechanical design of each joint, servo actuation, and the balance and gait control that walking needs.",
    tags: ['Humanoid', 'Servo control', 'SolidWorks', 'Kinematics'],
  },
  {
    title: 'Self-Balancing Robot',
    status: 'Completed',
    description:
      'Designed and developed a two-wheeled self-balancing robot powered by an ESP32-S3, MPU motion sensor, N20 geared motors and wheel encoders. Built the embedded control system using feedback control for real-time stability.',
    tags: ['ESP32-S3', 'MPU Sensor', 'N20 Geared Motors', 'Wheel Encoders'],
  },
];

export const PROJECT_GALLERY = [
  {
    image: asset('projects/amr.png'),
    model: asset('models/amr.glb'),
    video: asset('projects/amr-intro.mp4'),
    alt: 'BUMBLEB AMR autonomous warehouse robot preview',
    title: '01 · BUMBLEB AMR',
    caption: 'ROS 2 · SLAM · Nav2 warehouse robot & live web mission dashboard',
  },
  {
    image: asset('projects/novabot.png'),
    model: asset('models/novabot.glb'),
    alt: 'Nova-Bot differential-drive robot preview',
    title: '02 · Nova-Bot',
    caption: 'Raspberry Pi 5, Arduino Nano, RPLidar A1M8 & Gazebo simulation',
  },
  {
    image: asset('projects/humanoid.jpg'),
    model: asset('models/humanoid.glb'),
    alt: '18-DOF humanoid robot preview',
    title: '03 · 18-DOF humanoid',
    caption: 'Full-body joint CAD, servo actuation & bipedal gait kinematics',
  },
  {
    image: asset('projects/zeno_robot.png'),
    model: asset('models/zeno_robot.glb'),
    alt: 'Self-Balancing Robot (Zeno) preview',
    title: '04 · Self-Balancing Robot',
    caption: 'ESP32-S3, MPU motion sensor, N20 geared motors & feedback control',
  },
];

export const CERTIFICATIONS = [
  {
    badge: 'NP',
    title: 'Internet of Things (Elite)',
    subtitle: 'NPTEL',
    certificate: asset('certificates/internet-of-things.pdf'),
  },
  {
    badge: 'NP',
    title: 'Fundamentals of Deep Learning',
    subtitle: 'NPTEL',
    certificate: asset('certificates/fundamentals-of-deep-learning.pdf'),
  },
  {
    badge: 'NP',
    title: 'Machine Learning',
    subtitle: 'NPTEL',
    certificate: asset('certificates/machine-learning.pdf'),
  },
  {
    badge: 'NP',
    title: 'Product Design and Manufacturing',
    subtitle: 'NPTEL',
    certificate: asset('certificates/product-design-and-manufacturing.pdf'),
  },
  {
    badge: 'NP',
    title: 'E-Business',
    subtitle: 'NPTEL',
    certificate: asset('certificates/e-business.pdf'),
  },
  {
    badge: 'NP',
    title: 'Business-to-Business',
    subtitle: 'NPTEL',
    certificate: asset('certificates/business-to-business.pdf'),
  },
  {
    badge: 'U',
    title: 'ROS for Beginners',
    subtitle: 'Udemy',
    certificate: asset('certificates/ros-for-beginners.pdf'),
  },
  {
    badge: 'U',
    title: 'SolidWorks CSWA preparation',
    subtitle: 'Udemy',
    certificate: asset('certificates/solidworks-cswa-preparation.jpg'),
  },
  {
    badge: 'in',
    title: 'Learning Industrial Automation',
    subtitle: 'LinkedIn Learning',
    certificate: asset('certificates/learning-industrial-automation.pdf'),
  },
  {
    badge: 'in',
    title: 'Learning PLC Ladder Logic 1: The Basics',
    subtitle: 'LinkedIn Learning',
    certificate: asset('certificates/plc-ladder-logic-basics.pdf'),
  },
  {
    badge: 'in',
    title: 'PLC Memory Organization',
    subtitle: 'LinkedIn Learning',
    certificate: asset('certificates/plc-memory-organization.pdf'),
  },
  {
    badge: '✈',
    title: 'Licensed drone pilot',
    subtitle: 'Rajalakshmi Aviation School · Jul 2026',
    certificate: asset('certificates/drone-pilot-license.pdf'),
  },
];

export const ACHIEVEMENTS = [
  {
    badge: '★',
    title: 'Winner, Smart India Hackathon internal rounds',
    subtitle: 'Rajalakshmi Engineering College · 2025 and 2026',
  },
  {
    badge: '★',
    title: 'Winner, Design Thinking and Innovation Contest',
    subtitle: 'Rajalakshmi Engineering College · Apr 2026',
  },
  {
    badge: '★',
    title: 'Winner, Smaratathon 2.0 – Transportation and Logistics',
    subtitle: 'St Joseph Engineering College · Mar 2026',
  },
];

// Photos for the About card. Put files in public/about/ and list them here.
// With more than one, thumbnails appear under the card to switch between them.
export const PROFILE_PHOTOS = [asset('about/Thirunavukkarasu.png')];

// Every project in display order, with its gallery image and 3D model.
// To add a repo or demo link to a project, give it a `link` like Nova-Bot's.
export const ALL_PROJECTS = [FEATURED_PROJECT, ...PROJECTS].map((project, i) => {
  const media = PROJECT_GALLERY[i] || {};
  return {
    ...project,
    number: String(i + 1).padStart(2, '0'),
    featured: i === 0,
    status: project.status || 'Featured project',
    image: media.image,
    alt: media.alt,
    model: media.model,
    video: media.video,
    caption: media.caption,
    // Tools from the Skills list whose "Used in" mentions this project.
    tools: SKILLS.filter((skill) =>
      skill.usedIn.some((use) =>
        use.toLowerCase().startsWith(project.title.split(' ')[0].toLowerCase())
      )
    ).map((skill) => skill.name),
  };
});

export const GITHUB_PROFILE = 'https://github.com/thirun30-dev';
