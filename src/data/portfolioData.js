// Public files live under the site's base path (e.g. /portfolio/ on GitHub Pages).
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const NAV_LINKS = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#research', id: 'research', label: 'Research' },
  { href: '#certifications', id: 'certifications', label: 'Certifications' },
  { href: '#achievements', id: 'achievements', label: 'Achievements' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export const SKILLS = [
  {
    name: 'ROS 2',
    category: 'Robotics',
    si: 'ros',
    color: '#22314E',
    level: 90,
    usedIn: ['BUMBLEB AMR', 'Nova-Bot', 'E.D.G.E.'],
    description: 'The backbone of every robot I build: nodes, topics, actions and launch files.',
  },
  {
    name: 'Nav2',
    category: 'Robotics',
    monogram: 'N2',
    color: '#1b6ac9',
    level: 80,
    usedIn: ['BUMBLEB AMR', 'E.D.G.E.'],
    description: 'Path planning and navigation to goals across a warehouse map.',
  },
  {
    name: 'SLAM',
    category: 'Robotics',
    monogram: 'SL',
    color: '#0f8a6a',
    level: 75,
    usedIn: ['BUMBLEB AMR', 'Nova-Bot'],
    description: 'Building occupancy maps from LiDAR scans while localising the robot.',
  },
  {
    name: 'Gazebo',
    category: 'Robotics',
    monogram: 'Gz',
    color: '#e86a1a',
    level: 75,
    usedIn: ['Nova-Bot', 'E.D.G.E.'],
    description: 'Physics simulation to test robots and warehouses before hardware.',
  },
  {
    name: 'RViz',
    category: 'Robotics',
    monogram: 'Rv',
    color: '#7a3fd1',
    level: 75,
    usedIn: ['E.D.G.E.', 'BUMBLEB AMR'],
    description: 'Visualising maps, paths, sensor data and robot state.',
  },
  {
    name: 'MoveIt',
    category: 'Robotics',
    monogram: 'Mi',
    color: '#2f6db5',
    level: 55,
    usedIn: ['E.D.G.E.'],
    description: 'Motion planning for the pick-and-place arm in the fleet simulation.',
  },
  {
    name: 'NVIDIA Isaac Sim',
    category: 'Robotics',
    si: 'nvidia',
    color: '#76B900',
    level: 30,
    learning: true,
    usedIn: ['E.D.G.E. (next step)'],
    description: 'Moving my simulations to photorealistic, GPU-accelerated scenes.',
  },
  {
    name: 'Python',
    category: 'Programming',
    si: 'python',
    color: '#3776AB',
    level: 85,
    usedIn: ['All ROS 2 packages', 'E.D.G.E.', 'OPTIMUS AI', 'GlowCart'],
    description: 'My main language for ROS 2 nodes, planners, tooling and data work.',
  },
  {
    name: 'Ubuntu and Linux',
    category: 'Programming',
    si: 'ubuntu',
    color: '#E95420',
    level: 80,
    usedIn: ['ROS 2 Jazzy workstation', 'Raspberry Pi 5'],
    description: 'My daily setup for ROS 2, simulation and embedded boards.',
  },
  {
    name: 'Git',
    category: 'Programming',
    si: 'git',
    color: '#F03C2E',
    level: 70,
    usedIn: ['nova_ws on GitHub'],
    description: 'Version control for every workspace I publish.',
  },
  {
    name: 'SolidWorks',
    category: 'CAD',
    si: 'dassaultsystemes',
    color: '#005386',
    level: 80,
    usedIn: ['Nova-Bot chassis', '18-DOF humanoid'],
    description: 'Mechanical design of chassis, mounts and robot parts.',
  },
  {
    name: '3D printing',
    category: 'CAD',
    monogram: '3D',
    color: '#c2410c',
    level: 70,
    usedIn: ['Nova-Bot chassis and enclosure'],
    description: 'Turning CAD parts into real, testable prototypes.',
  },
  {
    name: 'Raspberry Pi 5',
    category: 'Hardware',
    si: 'raspberrypi',
    color: '#A22846',
    level: 75,
    usedIn: ['Nova-Bot'],
    description: 'The onboard computer running ROS 2.',
  },
  {
    name: 'SQL',
    category: 'Programming',
    monogram: 'SQ',
    color: '#0e7490',
    level: 70,
    usedIn: ['GlowCart'],
    description: 'Designing and querying the database behind apps and dashboards.',
  },
  {
    name: 'pytest',
    category: 'Programming',
    si: 'pytest',
    color: '#0A9EDC',
    level: 65,
    usedIn: ['E.D.G.E.'],
    description: 'Testing the fleet manager\'s task planning and safety logic.',
  },
  {
    name: 'IoT',
    category: 'Hardware',
    monogram: 'IoT',
    color: '#15803d',
    level: 60,
    usedIn: ['NPTEL Internet of Things (Elite)'],
    description: 'Connected sensors and devices that report and act over a network.',
  },
  {
    name: 'PLC fundamentals',
    category: 'Systems',
    monogram: 'PL',
    color: '#a16207',
    level: 50,
    usedIn: ['LinkedIn Learning PLC Basics'],
    description: 'Ladder logic and the controllers that run factory automation.',
  },
  {
    name: 'Ollama / local LLMs',
    category: 'AI',
    si: 'ollama',
    color: '#0a1220',
    level: 65,
    usedIn: ['E.D.G.E.', 'OPTIMUS AI'],
    description: 'Turning plain-language requests into robot task plans.',
  },
  {
    name: 'Computer vision',
    category: 'AI',
    monogram: 'CV',
    color: '#5b21b6',
    level: 50,
    usedIn: ['Learning and coursework'],
    description: 'Perception for detecting and understanding objects around a robot.',
  },
  {
    name: 'Reinforcement learning',
    category: 'AI',
    monogram: 'RL',
    color: '#be123c',
    level: 25,
    learning: true,
    usedIn: ['Exploring'],
    description: 'Training control policies for robots in simulation.',
  },
  {
    name: 'System integration',
    category: 'Systems',
    monogram: 'SI',
    color: '#334155',
    level: 80,
    usedIn: ['BUMBLEB AMR', 'Nova-Bot', 'E.D.G.E.'],
    description: 'Bringing sensors, software and mechanics together into one working robot.',
  },
  {
    name: 'Web dashboards',
    category: 'Systems',
    monogram: 'WD',
    color: '#0369a1',
    level: 70,
    usedIn: ['BUMBLEB AMR'],
    description: 'A browser dashboard for sending missions and monitoring the robot.',
  },
  {
    name: 'Industrial automation',
    category: 'Systems',
    monogram: 'IA',
    color: '#a16207',
    level: 60,
    usedIn: ['Coursework', 'E.D.G.E. warehouse'],
    description: 'Automated workflows for warehouse and factory settings.',
  },
];

export const FEATURED_PROJECT = {
  number: '01',
  title: 'BUMBLEB AMR',
  description:
    "An autonomous mobile robot for moving goods around a warehouse. It maps the floor, plans its own route between docks and avoids obstacles on the way, while an operator sends missions and watches the robot's position and status live from a web dashboard.",
  role:
    'What I worked on: the ROS 2 navigation stack, the mapping and localisation setup, and the browser dashboard that connects the operator to the robot.',
  tags: ['ROS 2', 'Nav2', 'SLAM', 'Web dashboard', 'Warehouse transport'],
};

export const PROJECTS = [
  {
    title: 'Nova-Bot',
    status: 'Building now',
    description:
      "A differential-drive robot I'm building as a hands-on learning platform. A Raspberry Pi 5 runs ROS 2 while an Arduino Nano drives two 550 RPM encoder motors through a TB6612FNG driver. Wheel encoders and an MPU9250 IMU give odometry, and an RPLidar A1M8 maps the room. The chassis and enclosure are designed in CAD and 3D-printed, and the full robot was simulated in Gazebo first.",
    tags: ['ROS 2', 'Differential drive', 'LiDAR', '3D printing'],
    link: {
      label: 'github.com/thirun30-dev/nova_ws',
      href: 'https://github.com/thirun30-dev/nova_ws',
    },
  },
  {
    title: 'E.D.G.E. fleet brain',
    status: 'Simulation',
    description:
      'Enhanced Digital General Intelligence Engine. It started as a JARVIS-style desktop assistant and grew into a central brain for a warehouse fleet. You type what you need, a local LLM plans it, and E.D.G.E. hands each step to AMRs, a pick-and-place arm or a humanoid, with safety interlocks, battery checks and a latched e-stop. Plans are passed as validated JSON with a rule-based fallback, and the core logic is tested with pytest.',
    tags: ['ROS 2 Jazzy', 'Ollama', 'Nav2', 'MoveIt', 'Gazebo', 'pytest'],
  },
  {
    title: '18-DOF humanoid',
    status: 'In development',
    description:
      "A humanoid with 18 degrees of freedom across its legs, arms and torso. I'm working through the mechanical design of each joint, servo actuation, and the balance and gait control that walking needs.",
    tags: ['Humanoid', 'Servo control', 'SolidWorks', 'Kinematics'],
  },
  {
    title: 'OPTIMUS AI',
    status: 'Ongoing',
    description:
      'A separate AI assistant of mine, built for system tasks: security checks, maintenance, video analysis and encryption. It pulls in information from the internet to help me study robotics, and you can chat with it through a Telegram bot.',
    tags: ['Python', 'LLMs', 'Telegram bot', 'Automation'],
  },
  {
    title: 'GlowCart',
    status: 'Software project',
    description:
      'An Amazon-style shopping app for cosmetics with product listings, a cart and orders, built in Python on a SQL database. It shows the backend and database skills I bring to robot dashboards.',
    tags: ['Python', 'SQL', 'App development'],
  },
];

export const PROJECT_GALLERY = [
  {
    image: asset('projects/bumbleb.svg'),
    model: asset('models/bumbleb.glb'),
    alt: 'BUMBLEB AMR autonomous warehouse robot preview',
    title: '01 · BUMBLEB AMR',
    caption: 'ROS 2 · SLAM · Nav2 warehouse robot & live web mission dashboard',
  },
  {
    image: asset('projects/novabot.svg'),
    model: asset('models/novabot.glb'),
    alt: 'Nova-Bot differential-drive robot schematic',
    title: '02 · Nova-Bot',
    caption: 'Raspberry Pi 5, Arduino Nano, RPLidar A1M8 & Gazebo simulation',
  },
  {
    image: asset('projects/edge.svg'),
    model: asset('models/edge.glb'),
    alt: 'E.D.G.E. multi-robot fleet planner architecture',
    title: '03 · E.D.G.E. fleet brain',
    caption: 'Local LLM task planner with safety gate across AMRs, arm & humanoid',
  },
  {
    image: asset('projects/humanoid.svg'),
    model: asset('models/humanoid.glb'),
    alt: '18-DOF humanoid kinematic joint layout',
    title: '04 · 18-DOF humanoid',
    caption: 'Full-body joint CAD, servo actuation & bipedal gait kinematics',
  },
  {
    image: asset('projects/optimus.svg'),
    model: asset('models/optimus.glb'),
    alt: 'OPTIMUS AI assistant system diagram',
    title: '05 · OPTIMUS AI',
    caption: 'System checks, encryption, video analysis & Telegram bot interface',
  },
  {
    image: asset('projects/glowcart.svg'),
    model: asset('models/glowcart.glb'),
    alt: 'GlowCart Python and SQL backend schema',
    title: '06 · GlowCart',
    caption: 'Python & SQL catalog, cart and order backend architecture',
  },
];

export const RESEARCH_ITEMS = [
  {
    kind: 'Journal paper',
    title: 'A low-cost ROS 2 autonomous mobile robot for warehouse transport',
    defaultOpen: true,
    paragraphs: [
      'The paper presents Optimus, an AMR built from low-cost parts on ROS 2. Instead of curving through turns, it rotates in place to face its next waypoint and then drives straight, which keeps motion predictable in narrow warehouse aisles. A web-based mission control lets an operator assign transport jobs and follow the robot without touching ROS directly.',
    ],
    todo: 'Add: journal name · status · DOI link',
  },
  {
    kind: 'Experiment',
    title: 'Multi-robot fleet coordination with an LLM planner',
    paragraphs: [
      'E.D.G.E. turns a request like "move box A to the packing station" into a step-by-step plan using a local LLM (Qwen 2.5 on Ollama). A fleet manager assigns each step to the nearest idle robot: two AMRs on Nav2, a Panda arm on MoveIt and a humanoid. If the LLM\'s plan fails validation, a rule-based planner takes over.',
      "A safety gate checks every step before it runs: the arm can only move when an AMR is docked, robots can't crowd the same station, and any robot below 20% battery or an e-stop halts the plan.",
    ],
  },
  {
    kind: 'Experiment',
    title: 'AMR simulation in Gazebo',
    paragraphs: [
      'The nova_ws workspace models Nova-Bot in Gazebo so mapping, localisation and navigation are tuned in simulation before the real robot runs them. The code is public on GitHub.',
    ],
  },
  {
    kind: 'Exploring',
    title: 'Reinforcement learning and NVIDIA Isaac Sim',
    paragraphs: [
      'Next step for the fleet work: moving the warehouse into NVIDIA Isaac Sim for realistic sensors and lighting, and learning reinforcement learning to train robot control policies in simulation.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    badge: 'IITM',
    title: 'BS in Data Science',
    subtitle: 'IIT Madras · online degree in progress',
  },
  {
    badge: 'NP',
    title: 'Internet of Things (Elite)',
    subtitle: 'NPTEL',
  },
  {
    badge: 'NP',
    title: 'Fundamentals of Deep Learning',
    subtitle: 'NPTEL',
  },
  {
    badge: 'NP',
    title: 'Product Design and Manufacturing',
    subtitle: 'NPTEL',
  },
  {
    badge: 'NP',
    title: 'E-Business · Business-to-Business',
    subtitle: 'NPTEL · two courses',
  },
  {
    badge: 'U',
    title: 'ROS for Beginners',
    subtitle: 'Udemy',
  },
  {
    badge: 'U',
    title: 'SOLIDWORKS (CSWA & CSWP preparation) · GD&T Basics',
    subtitle: 'Udemy · two courses',
  },
  {
    badge: 'in',
    title: 'PLC Basics',
    subtitle: 'LinkedIn Learning',
  },
  {
    badge: '✈',
    title: 'Licensed drone pilot',
    subtitle: 'Rajalakshmi Aviation School · Jul 2026',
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
  {
    badge: '◆',
    title: 'Co-head, Maze Navigator',
    subtitle: 'TITANIUM 2027 · Rajalakshmi Engineering College',
    description:
      "Leading the robot maze-navigation event at the college's technical fest, together with Kabilan P.",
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
