export const PROFILE = {
  firstName: 'Fakruddin',
  lastName: 'Khan',
  brand: 'Fakruddin.',
  monogram: 'FK',
  availability: 'AVAILABLE FOR PROJECTS & INTERNSHIPS',
  studentTitle: 'B.Tech Computer Engineering Student',
  roleLine: 'Software Developer • Full-Stack • IoT',
  heroSubtitle:
    'I build full-stack web apps, smart IoT hardware systems, and practical AI/ML solutions.',
  college: 'Sanjivani College of Engineering',
  university: 'SPPU',
  degree: 'B.Tech in Computer Engineering',
  location: 'Maharashtra, India',
  githubHandle: 'Fakruddin-Coder',
  githubUrl: 'https://github.com/Fakruddin-Coder',
  linkedinHandle: 'fakruddin-khan-6a6b7333a',
  linkedinUrl: 'https://www.linkedin.com/in/fakruddin-khan-6a6b7333a',
  resumeUrl: '/Fakruddin_Khan_Resume.pdf',
  resumePreviewUrl: '/images/resume-preview.jpg',
  resumeFileName: 'Fakruddin_Khan_Resume.pdf',
  email: 'fakruddin.khan1028@gmail.com',
  responseNote: 'Replies within a day',
  responseSubnote: 'usually much sooner',
}

export const TYPING_ROLES = [
  'Software Developer',
  'Full-Stack Developer',
  'AI/ML Enthusiast',
  'Aspiring Data Analyst',
  'Technology Explorer',
]

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const HERO_BADGES = [
  {
    label: 'Full-Stack Dev',
    position: 'top-[22%] left-[2%] sm:left-[6%] md:left-[12%] lg:left-[18%]',
    floatDelay: 0,
    floatY: -9,
    parallax: 24,
  },
  {
    label: 'AI & ML',
    position: 'top-[18%] right-[3%] sm:right-[7%] md:right-[13%] lg:right-[19%]',
    floatDelay: 0.8,
    floatY: -11,
    parallax: -22,
  },
  {
    label: 'IoT & ESP32',
    position: 'top-[54%] left-[0%] sm:left-[3%] md:left-[8%] lg:left-[15%]',
    floatDelay: 1.4,
    floatY: 8,
    parallax: 28,
  },
  {
    label: 'Quantum Computing',
    position: 'top-[52%] right-[-1%] sm:right-[2%] md:right-[7%] lg:right-[13%]',
    floatDelay: 0.4,
    floatY: -8,
    parallax: -26,
  },
  {
    label: 'Python & SQL',
    position: 'bottom-[15%] left-[52%] -translate-x-1/2 sm:left-[58%] md:left-[64%] lg:left-[66%]',
    floatDelay: 1.9,
    floatY: 10,
    parallax: 18,
  },
]

export const MARQUEE_ITEMS = [
  'Full-Stack Web Apps',
  'FastAPI & Flask',
  'Quantum Optimization (QAOA)',
  'ESP32 & IoT Sensors',
  'MySQL & PostgreSQL',
  'Machine Learning',
  'Interactive Dashboards',
  'Leaflet.js Maps',
  'DSA in C++ & Java',
  'Clean Editorial UI',
]

export const SKILLS = [
  {
    number: '01',
    title: 'Full-Stack Web Dev',
    description: 'Python (Flask, FastAPI), Node.js, HTML, CSS, and modern JavaScript web applications engineered end to end.',
    iconName: 'Code2',
    tags: ['Flask', 'FastAPI', 'Node.js', 'JavaScript'],
  },
  {
    number: '02',
    title: 'Database & Backend',
    description: 'MySQL, MongoDB, and Supabase (PostgreSQL) — complete with triggers, functions, and cursor-based stored procedures.',
    iconName: 'Database',
    tags: ['MySQL', 'MongoDB', 'PostgreSQL', 'Triggers'],
  },
  {
    number: '03',
    title: 'IoT & Embedded',
    description: 'Arduino Uno R3, ESP32, and ESP8266 hardware prototypes wired to real-time sensor telemetry and live web dashboards.',
    iconName: 'Cpu',
    tags: ['ESP32', 'ESP8266', 'Arduino Uno', 'Sensors'],
  },
  {
    number: '04',
    title: 'AI, ML & Quantum',
    description: 'Demand forecasting models, QAOA combinatorial optimization pipelines, and actionable data analytics workflows.',
    iconName: 'BrainCircuit',
    tags: ['Forecasting', 'QAOA', 'Python ML', 'Analytics'],
  },
  {
    number: '05',
    title: 'DSA & Problem Solving',
    description: 'Structured algorithmic thinking in C++, Java, and SQL with a strong focus on time-space optimization and competitive logic.',
    iconName: 'Terminal',
    tags: ['C++', 'Java', 'SQL', 'Algorithms'],
  },
  {
    number: '06',
    title: 'UI & Motion Dashboards',
    description: 'Minimalist responsive interfaces, motion-first interactions, and geospatial visualizations powered by Leaflet.js.',
    iconName: 'Sparkles',
    tags: ['Leaflet.js', 'React', 'Tailwind', 'Motion UI'],
  },
]

export const PROJECT_FILTERS = [
  'All',
  'Full-Stack',
  'AI / Quantum',
  'IoT',
]

export const PROJECTS = [
  {
    id: 'quantumgrid-ai',
    title: 'QuantumGrid AI',
    subtitle: 'qgrid-ai',
    category: 'AI / Quantum',
    tags: ['AI / Quantum', 'Full-Stack'],
    featured: true,
    year: '2026',
    shortDesc:
      'Quantum-Enhanced Smart Grid & EV Charging Optimizer using FastAPI, Leaflet.js, ML demand forecasting, and QAOA.',
    fullDesc:
      'QuantumGrid AI tackles urban EV charging congestion by combining machine-learning demand forecasting with Quantum Approximate Optimization Algorithm (QAOA) load scheduling. A FastAPI backend orchestrates real-time node balancing while an interactive Leaflet.js map visualizes grid stress, charging station allocation, and optimized energy routing.',
    highlights: [
      'Hybrid ML demand forecasting pipeline predicting station load peaks ahead of demand surges.',
      'QAOA-inspired combinatorial optimization engine balancing grid load across distributed EV hubs.',
      'High-speed FastAPI backend serving live simulation telemetry to an interactive Leaflet.js dashboard.',
      'Clean geospatial visualization layer enabling operators to inspect optimal routes and hub status.',
    ],
    techStack: ['FastAPI', 'Python', 'Leaflet.js', 'QAOA', 'Machine Learning', 'REST APIs'],
    image: '/images/project-quantumgrid.jpg',
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'QUANTUM • EV',
  },
  {
    id: 'aquanova',
    title: 'AquaNova',
    subtitle: 'Smart Aquarium IoT',
    category: 'IoT',
    tags: ['IoT'],
    featured: true,
    year: '2025',
    shortDesc:
      'Smart aquarium water-quality monitoring and management system built with physical microcontrollers and sensors.',
    fullDesc:
      'AquaNova transforms manual aquarium maintenance into an automated IoT ecosystem. Built around physical microcontrollers and precision water-quality sensors, it continuously monitors critical aquatic parameters, detects unsafe threshold drifts in real time, and presents crisp environmental telemetry through an intuitive dashboard.',
    highlights: [
      'Physical microcontroller integration (ESP32 / Arduino) reading live multi-sensor water telemetry.',
      'Automated threshold monitoring alerting users to temperature, clarity, or chemical drift.',
      'Real-time web dashboard structured for glanceable status monitoring and historical tracking.',
      'Modular hardware architecture designed for easy expansion with relays and dosing pumps.',
    ],
    techStack: ['ESP32', 'Arduino Uno R3', 'Sensors', 'C++', 'IoT Dashboard', 'Real-time Data'],
    image: '/images/project-aquanova.jpg',
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'IOT • HARDWARE',
  },
  {
    id: 'turfbook',
    title: 'TurfBook',
    subtitle: 'GreenField Arena',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: true,
    year: '2025',
    shortDesc:
      'Full-stack turf booking web app built with Flask, JS, and MySQL (triggers, functions, cursor-based stored procedures).',
    fullDesc:
      'TurfBook (GreenField Arena) is a production-styled sports turf reservation platform engineered to showcase deep relational database architecture. Beyond a responsive Flask + JavaScript booking UI, its MySQL layer leverages automated triggers, deterministic functions, and cursor-based stored procedures to guarantee conflict-free scheduling and clean billing summaries.',
    highlights: [
      'Conflict-free slot reservation workflow backed by transactional MySQL triggers and constraints.',
      'Custom SQL functions and cursor-based stored procedures generating automated booking & revenue logs.',
      'Responsive Flask + vanilla JavaScript interface for seamless slot discovery and confirmation.',
      'Clean administrative overview separating arena availability, bookings, and customer records.',
    ],
    techStack: ['Python', 'Flask', 'JavaScript', 'MySQL', 'Triggers', 'Stored Procedures'],
    image: '/images/project-turfbook.jpg',
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'FULL-STACK • SQL',
  },
  {
    id: 'mentor-mentee',
    title: 'Mentor-Mentee System',
    subtitle: 'Academic Web Platform',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: false,
    year: '2025',
    shortDesc:
      'Web platform featuring form validation, profile photo uploads, and interactive edit/delete modals.',
    fullDesc:
      'A streamlined academic mentoring platform built to organize faculty-student guidance effortlessly. Users can register structured mentee records with client and server-side validation, upload profile photography, inspect mentoring progress, and perform quick inline updates or safe removals through polished interactive modals.',
    highlights: [
      'Comprehensive multi-field form validation ensuring clean, complete academic profile records.',
      'Secure profile photo upload flow with instant visual preview inside student/mentor cards.',
      'Smooth interactive edit and delete confirmation modals reducing friction and accidental changes.',
      'Responsive card-driven directory layout tailored for quick faculty lookup and filtering.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Backend Validation', 'File Uploads', 'CRUD Modals'],
    image: '/images/project-mentor.jpg',
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'WEB PLATFORM',
  },
]

export const STATS = [
  { value: 4, suffix: '+', label: 'Featured Projects' },
  { value: 10, suffix: '+', label: 'Tech & Tools' },
  { value: 2026, suffix: '', label: 'Active Builder', raw: true },
  { value: 100, suffix: '%', label: 'Curiosity' },
]

export const ABOUT_TIMELINE = [
  {
    period: 'B.Tech • Present',
    title: 'Computer Engineering Student',
    org: 'Sanjivani College of Engineering (SPPU)',
    description:
      'Building a strong foundation in algorithms, relational databases, computer networks, and embedded systems while shipping full-stack side projects.',
  },
  {
    period: '2025 – 2026',
    title: 'Full-Stack, AI & Quantum Explorer',
    org: 'Independent Builder & Hackathon Developer',
    description:
      'Architecting smart grid EV optimizers (QAOA + FastAPI), database-driven booking apps (MySQL procedures & triggers), and clean motion-first interfaces.',
  },
  {
    period: 'Hardware Lab',
    title: 'IoT & Microcontroller Prototyping',
    org: 'Arduino Uno R3 • ESP32 • ESP8266',
    description:
      'Connecting real-world physical sensors to sleek web dashboards for projects like AquaNova smart water-quality monitoring.',
  },
]

export const ABOUT_PAGE_VALUES = [
  {
    title: 'Curious Learner',
    description:
      'Always exploring new technologies, frameworks, and hardware concepts to expand my engineering toolkit.',
    iconName: 'Compass',
  },
  {
    title: 'Problem Solver',
    description:
      'Enjoy breaking complex requirements into clear, structured, and maintainable software architectures.',
    iconName: 'Puzzle',
  },
  {
    title: 'Technology Enthusiast',
    description:
      'Deeply interested in full-stack systems, IoT microcontrollers, AI/ML forecasting, and emerging quantum tools.',
    iconName: 'Cpu',
  },
  {
    title: 'Continuous Builder',
    description:
      'Focused on turning classroom concepts and rough sketches into working, real-world web and hardware projects.',
    iconName: 'Rocket',
  },
]

export const ABOUT_PAGE_INTERESTS = [
  {
    eyebrow: 'FULL-STACK DEVELOPMENT',
    title: 'Full-Stack Web Systems',
    description:
      'Building responsive web platforms end to end with clean APIs and dependable relational databases.',
    iconName: 'Code2',
    tags: ['Flask & FastAPI', 'MySQL & PostgreSQL', 'Clean Architecture'],
  },
  {
    eyebrow: 'ARTIFICIAL INTELLIGENCE',
    title: 'AI, ML & Quantum',
    description:
      'Exploring demand forecasting, intelligent optimization pipelines, and QAOA-backed smart grid modeling.',
    iconName: 'BrainCircuit',
    tags: ['Demand Forecasting', 'QAOA Optimization', 'Data Analytics'],
  },
  {
    eyebrow: 'CONNECTED HARDWARE',
    title: 'IoT & Embedded Systems',
    description:
      'Bridging physical microcontrollers and live sensors with crisp, real-time monitoring dashboards.',
    iconName: 'Radio',
    tags: ['ESP32 & Arduino', 'Live Telemetry', 'Sensor Dashboards'],
  },
  {
    eyebrow: 'ALGORITHMIC LOGIC',
    title: 'DSA & Problem Solving',
    description:
      'Strengthening core computer science foundations through consistent practice in C++, Java, and SQL.',
    iconName: 'Terminal',
    tags: ['C++ & Java', 'SQL Logic', 'Optimization'],
  },
]

export const ABOUT_PROCESS_STEPS = [
  {
    number: '01',
    badge: 'Clarity First',
    title: 'Understand',
    short: 'Understand the problem, constraints, and real user requirements.',
    detail:
      'Map out core user flows, data models, hardware inputs, and edge cases before writing the first line of code.',
  },
  {
    number: '02',
    badge: 'Research',
    title: 'Explore',
    short: 'Research frameworks, algorithms, and practical architectures.',
    detail:
      'Compare database designs, API patterns, sensor choices, and optimization techniques to pick the cleanest approach.',
  },
  {
    number: '03',
    badge: 'Execution',
    title: 'Build',
    short: 'Develop, wire, experiment, and ship working prototypes.',
    detail:
      'Combine modular backend code, structured SQL logic, embedded firmware, and responsive motion-first interfaces.',
  },
  {
    number: '04',
    badge: 'Refinement',
    title: 'Improve',
    short: 'Test, optimize, polish details, and continuously learn.',
    detail:
      'Refine edge cases, responsiveness, performance, and visual craft while carrying every lesson into the next build.',
  },
]

export const ABOUT_OUTSIDE_INTERESTS = [
  {
    title: 'Cricket',
    subtitle: 'Strategy, teamwork & staying active',
    iconName: 'Trophy',
  },
  {
    title: 'Tech Exploration',
    subtitle: 'Tracking emerging developer ecosystems',
    iconName: 'Compass',
  },
  {
    title: 'Learning',
    subtitle: 'Expanding fundamentals & new languages',
    iconName: 'BookOpen',
  },
  {
    title: 'Building Projects',
    subtitle: 'Turning rough ideas into working tools',
    iconName: 'Layers',
  },
]

/* ==========================================
   FULL WORK PAGE DATA (01 Selected, 02 Prototypes, 03 Labs)
   ========================================== */
export const WORK_FILTERS = [
  'All',
  'AI / ML',
  'Full-Stack',
  'Frontend Development',
  'IoT',
]

export const ALL_SELECTED_WORK = [
  {
    id: 'aquanova',
    title: 'AquaNova',
    subtitle: 'Smart Aquarium IoT',
    category: 'IoT',
    tags: ['IoT'],
    featured: true,
    year: '2025',
    iconName: 'Waves',
    shortDesc:
      'Smart aquarium water-quality monitoring and management system built with physical microcontrollers and sensors.',
    fullDesc:
      'AquaNova transforms manual aquarium maintenance into an automated IoT ecosystem. Built around physical microcontrollers and precision water-quality sensors, it continuously monitors critical aquatic parameters, detects unsafe threshold drifts in real time, and presents crisp environmental telemetry through an intuitive dashboard.',
    highlights: [
      'Physical microcontroller integration (ESP32 / ESP32-CAM) reading live multi-sensor water telemetry.',
      'Automated threshold monitoring alerting users to temperature, clarity, or chemical drift.',
      'Real-time web dashboard structured for glanceable status monitoring and historical tracking.',
    ],
    techStack: ['ESP32', 'ESP32-CAM', 'Sensors', 'C++', 'IoT Dashboard'],
    image: '/images/project-aquanova.jpg',
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'IOT • HARDWARE',
  },
  {
    id: 'autoprice-ai',
    title: 'AutoPrice AI',
    subtitle: 'ML Price Predictor',
    category: 'AI / ML',
    tags: ['AI / ML'],
    featured: false,
    year: '2025',
    iconName: 'TrendingUp',
    shortDesc:
      'Machine-learning vehicle price estimation system analyzing brand, mileage, fuel type, and market trends.',
    fullDesc:
      'AutoPrice AI predicts realistic resale vehicle valuations using supervised regression models trained on structured automotive attributes. It combines clean preprocessing pipelines with an intuitive prediction workflow for instant pricing estimates.',
    highlights: [
      'Data preprocessing & feature engineering across vehicle age, mileage, transmission, and fuel type.',
      'Trained regression pipeline delivering fast, reliable price estimations.',
      'Simple interactive interface making ML predictions approachable for everyday buyers and sellers.',
    ],
    techStack: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn', 'Web UI'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'AI / ML',
  },
  {
    id: 'datacenter-optimizer',
    title: 'Data Center Cooling Load Optimizer',
    subtitle: 'Energy & Thermal AI',
    category: 'AI / ML',
    tags: ['AI / ML'],
    featured: true,
    year: '2026',
    iconName: 'Thermometer',
    shortDesc:
      'Intelligent cooling load optimization model designed to reduce server thermal overhead and power consumption.',
    fullDesc:
      'Data Center Cooling Load Optimizer models server heat load, ambient temperatures, and utilization trends to forecast cooling demand and recommend smarter energy distribution strategies for sustainable infrastructure.',
    highlights: [
      'Forecasts cooling demand patterns from compute load and environmental variables.',
      'Identifies peak efficiency operating points to curb excess power consumption.',
      'Clean analytics structure presenting thermal metrics and savings insights clearly.',
    ],
    techStack: ['Python', 'ML Forecasting', 'Data Analytics', 'Optimization'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'AI / ML',
  },
  {
    id: 'student-hub',
    title: 'Student Hub',
    subtitle: 'Academic Portal',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: false,
    year: '2025',
    iconName: 'GraduationCap',
    shortDesc:
      'Unified full-stack platform helping students organize coursework, resources, notices, and academic workflows.',
    fullDesc:
      'Student Hub centralizes everyday campus utilities inside a clean web application. Built to eliminate scattered notes and links, it organizes student profiles, academic resources, and structured updates in one responsive interface.',
    highlights: [
      'Clean full-stack CRUD workflows tailored for academic resource and profile management.',
      'Responsive dashboard UI built for quick lookup on desktop and mobile.',
      'Structured backend storage keeping student information organized and reliable.',
    ],
    techStack: ['React', 'Vite', 'Node.js', 'Express.js', 'REST API', 'CSS3'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'FULL-STACK',
  },
  {
    id: 'booktrack',
    title: 'BookTrack',
    subtitle: 'Library & Reading Manager',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: false,
    year: '2025',
    iconName: 'BookOpen',
    shortDesc:
      'Full-stack book tracking and library management system with clean cataloging, status tracking, and search.',
    fullDesc:
      'BookTrack streamlines tracking books, reading progress, and inventory records. It supports structured cataloging, instant filtering, and reliable relational persistence so collections stay neat and searchable.',
    highlights: [
      'Fast cataloging and search flow across authors, genres, and reading status.',
      'Backed by clean relational database queries and form validation.',
      'Crisp card-based layout designed for effortless browsing.',
    ],
    techStack: ['JavaScript', 'CSS', 'HTML'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'FULL-STACK',
  },
  {
    id: 'smartrent',
    title: 'SmartRent',
    subtitle: 'Rental Management App',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: true,
    year: '2025',
    iconName: 'Home',
    shortDesc:
      'Property and rental management web platform connecting tenants, listings, and structured booking tracking.',
    fullDesc:
      'SmartRent simplifies discovering, listing, and managing rental properties. With organized availability records, clear detail views, and structured backend data handling, it delivers a smooth end-to-end rental workflow.',
    highlights: [
      'Clean listing discovery and structured rental detail presentation.',
      'Relational backend tracking property status, tenants, and inquiries.',
      'Mobile-responsive UI built with crisp card hierarchies.',
    ],
    techStack: ['Full-Stack Web', 'JavaScript', 'SQL', 'Backend APIs'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'FULL-STACK',
  },
  {
    id: 'travel-itinerary-planner',
    title: 'Travel Itinerary Planner',
    subtitle: 'Trip Planning Tool',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: false,
    year: '2025',
    iconName: 'Compass',
    shortDesc:
      'Structured trip planner helping travelers organize destinations, day-by-day schedules, and essential notes.',
    fullDesc:
      'Travel Itinerary Planner turns loose destination lists into organized day-wise travel schedules. Designed for clarity, it lets users plan stops, manage timelines, and keep trip details accessible in one place.',
    highlights: [
      'Clear day-by-day itinerary structuring for multi-stop trips.',
      'Lightweight, responsive layout built for quick updates on the go.',
      'Modular design supporting notes, budgets, and activity sequencing.',
    ],
    techStack: ['Python', 'JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'FULL-STACK',
  },
  {
    id: 'lawlite',
    title: 'Lawlite',
    subtitle: 'Legal Information Platform',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: true,
    year: '2025',
    iconName: 'Scale',
    shortDesc:
      'Web application built with Flask routes and MySQL integration delivering dynamic, structured legal information.',
    fullDesc:
      'Lawlite makes structured legal resources simple to browse and submit. Powered by Flask routing and MySQL database integration, it supports dynamic pages, form handling, and clean relational storage.',
    highlights: [
      'Flask routing paired with MySQL database integration.',
      'Dynamic pages with clean form validation and structured content storage.',
      'Designed for fast lookup and clear readability.',
    ],
    techStack: ['Python', 'Flask', 'MySQL', 'HTML/CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'FULL-STACK',
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'Productivity Manager',
    category: 'Frontend Development',
    tags: ['Frontend Development'],
    featured: false,
    year: '2025',
    iconName: 'CheckSquare',
    shortDesc:
      'Clean task and workflow manager built to organize daily priorities, status updates, and focused execution.',
    fullDesc:
      'TaskFlow provides a distraction-free workspace for creating, tracking, and completing tasks. Emphasizing speed and simplicity, it helps users stay on top of deadlines with structured status tracking.',
    highlights: [
      'Fast task creation, completion toggling, and priority grouping.',
      'Clean minimal interface keeping focus squarely on active work.',
      'Responsive across desktop and mobile viewports.',
    ],
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'State Management'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'FRONTEND',
  },
  {
    id: 'calcpro',
    title: 'CalcPro',
    subtitle: 'Smart Calculator Utility',
    category: 'Frontend Development',
    tags: ['Frontend Development'],
    featured: false,
    year: '2024',
    iconName: 'Calculator',
    shortDesc:
      'Sleek frontend calculator utility designed for clean expression evaluation, error handling, and rapid usability.',
    fullDesc:
      'CalcPro is a polished frontend utility exploring clean input parsing, arithmetic evaluation logic, and responsive button ergonomics across desktop and mobile screens.',
    highlights: [
      'Structured expression parsing and clear error handling.',
      'Clean keyboard-friendly keypad layout.',
      'Lightweight, responsive frontend implementation.',
    ],
    techStack: ['JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'FRONTEND',
  },
  {
    id: 'mentorhub',
    title: 'MentorHub',
    subtitle: 'Mentor-Mentee Platform',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: false,
    year: '2025',
    iconName: 'Users',
    shortDesc:
      'Web platform featuring form validation, profile photo uploads, and interactive edit/delete modals.',
    fullDesc:
      'MentorHub streamlines faculty-student mentoring management. Users can register structured mentee records with validation, upload profile photography, review progress, and perform quick edits or removals via interactive modals.',
    highlights: [
      'Comprehensive multi-field form validation ensuring clean academic records.',
      'Profile photo upload flow with instant visual card preview.',
      'Smooth interactive edit and delete confirmation modals.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'File Uploads', 'CRUD Modals'],
    image: '/images/project-mentor.jpg',
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'FULL-STACK',
  },
  {
    id: 'turf-booking-system',
    title: 'Turf Booking System',
    subtitle: 'GreenField Arena',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: true,
    year: '2025',
    iconName: 'Trophy',
    shortDesc:
      'Full-stack turf booking web app built with Flask, JS, and MySQL (triggers, functions, cursor-based stored procedures).',
    fullDesc:
      'Turf Booking System (GreenField Arena) is a production-styled sports turf reservation platform engineered to showcase deep relational database architecture with automated triggers, functions, and cursor-based stored procedures.',
    highlights: [
      'Conflict-free slot reservation backed by transactional MySQL triggers.',
      'Custom SQL functions and cursor-based stored procedures for booking logs.',
      'Responsive Flask + JavaScript booking interface.',
    ],
    techStack: ['Python', 'Flask', 'JavaScript', 'MySQL', 'Triggers', 'Procedures'],
    image: '/images/project-turfbook.jpg',
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'FULL-STACK',
  },
]

export const PROTOTYPE_CONCEPTS = [
  {
    id: 'magic-mind-reader',
    title: 'Magic Mind Reader',
    subtitle: 'Interactive Experiment',
    category: 'Experimental',
    tags: ['Experimental'],
    badge: 'Experimental',
    year: '2024',
    shortDesc:
      'Clever interactive logic game using number-pattern mathematics and responsive UI state transitions.',
    fullDesc:
      'An entertaining experimental web app demonstrating mathematical deduction patterns wrapped in a clean, playful interactive flow.',
    highlights: [
      'Interactive step-by-step guessing sequence driven by deterministic logic.',
      'Clean responsive styling and snappy feedback states.',
    ],
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'Logic'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'EXPERIMENTAL',
  },
  {
    id: 'intelligent-text-search',
    title: 'Intelligent Text Search & Replace',
    subtitle: 'Algorithmic Utility',
    category: 'Prototype',
    tags: ['Prototype'],
    badge: 'Prototype',
    year: '2024',
    shortDesc:
      'Utility prototype implementing efficient pattern matching, highlighted occurrences, and batch text replacement.',
    fullDesc:
      'Built to explore string-matching algorithms in a practical utility, enabling fast text lookup, match highlighting, and controlled replace operations.',
    highlights: [
      'Fast pattern search paired with clean match highlighting.',
      'Safe preview and batch replacement workflow.',
    ],
    techStack: ['Algorithms', 'Strings', 'Python / JS'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'PROTOTYPE',
  },
  {
    id: 'dsa-visualizer',
    title: 'DSA Visualizer',
    subtitle: 'Learning Prototype',
    category: 'Academic',
    tags: ['Academic'],
    badge: 'Academic',
    year: '2025',
    shortDesc:
      'Visual learning tool illustrating core sorting, searching, and data structure operations step by step.',
    fullDesc:
      'Helps learners build intuition for classic algorithms by animating array comparisons, swaps, and traversals in real time.',
    highlights: [
      'Step-by-step animation clarifying algorithmic time complexity.',
      'Clean visual distinction between active, compared, and sorted elements.',
    ],
    techStack: ['DSA', 'JavaScript', 'Visualization'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'ACADEMIC',
  },
  {
    id: 'adsal',
    title: 'ADSAL',
    subtitle: 'Advanced DSA Lab Builds',
    category: 'Academic',
    tags: ['Academic'],
    badge: 'Academic',
    year: '2025',
    shortDesc:
      'Collection of advanced data structures and algorithm prototypes implemented for structured coursework.',
    fullDesc:
      'Explores trees, graphs, hashing, and advanced algorithmic strategies through clean lab implementations.',
    highlights: [
      'Structured implementations covering trees, graphs, and traversal algorithms.',
      'Focused on clarity and modular code organization.',
    ],
    techStack: ['C++', 'Data Structures', 'Algorithms'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'ACADEMIC',
  },
  {
    id: 'lifi-simulation-tool',
    title: 'LiFi Simulation Tool',
    subtitle: 'Optical Comm Simulation',
    category: 'Simulation',
    tags: ['Simulation'],
    badge: 'Simulation',
    year: '2025',
    shortDesc:
      'Simulation prototype modeling Light Fidelity (LiFi) visible-light data transmission behavior and signal flow.',
    fullDesc:
      'An academic simulation exploring how optical wireless communication encodes and transmits data using modulated light pulses, visualizing transmission parameters cleanly.',
    highlights: [
      'Models optical data transmission and basic environmental attenuation effects.',
      'Interactive conceptual demonstration built for academic presentation.',
    ],
    techStack: ['Simulation', 'Python / Web', 'Networking Concepts'],
    githubUrl: 'https://github.com/Fakruddin-Coder',
    accentLabel: 'SIMULATION',
  },
]

export const ACADEMIC_LABS = [
  {
    code: 'DSL',
    title: 'Data Structures Lab',
    focus: 'Arrays, Linked Lists, Stacks, Queues & Trees',
    lang: 'C++ / Python',
  },
  {
    code: 'JAVA_LAB',
    title: 'Java Programming Lab',
    focus: 'OOP, Collections, Exception Handling & Mini-Apps',
    lang: 'Java',
  },
  {
    code: 'DBMSL',
    title: 'Database Systems Lab',
    focus: 'SQL Queries, Triggers, Cursors & Stored Procedures',
    lang: 'MySQL',
  },
  {
    code: 'DVSTL',
    title: 'Data Visualization Lab',
    focus: 'Exploratory Analysis, Plotting & Insights',
    lang: 'Python',
  },
  {
    code: 'OOPL',
    title: 'Object-Oriented Lab',
    focus: 'Encapsulation, Inheritance, Polymorphism & Design',
    lang: 'C++ / Java',
  },
  {
    code: 'FDSL',
    title: 'Fundamentals of DS Lab',
    focus: 'Searching, Sorting & Core Algorithmic Logic',
    lang: 'C++ / Python',
  },
]

/* ==========================================
   DEDICATED TECHNICAL SKILLS PAGE DATA (10 Domains)
   ========================================== */
export const SKILLS_ECOSYSTEM = [
  {
    id: 'programming',
    number: '01',
    title: 'Programming Languages',
    filterLabel: 'Programming',
    description: 'Core languages for logic, problem-solving, and software development.',
    iconName: 'Code2',
    items: [
      { name: 'C', code: 'C', stage: 'core', note: 'Procedural logic, memory & pointers' },
      { name: 'C++', code: 'C++', stage: 'core', note: 'STL, DSA & competitive problem solving' },
      { name: 'Java', code: 'Jv', stage: 'core', note: 'Object-oriented design & lab coursework' },
      { name: 'Python', code: 'Py', stage: 'core', note: 'Flask, FastAPI, ML & automation' },
      { name: 'JavaScript', code: 'JS', stage: 'core', note: 'Interactive web logic & async APIs' },
      { name: 'TypeScript', code: 'TS', stage: 'exploring', note: 'Typed JavaScript for scalable apps' },
      { name: 'SQL', code: 'SQL', stage: 'core', note: 'Relational queries, triggers & procedures' },
    ],
  },
  {
    id: 'frontend',
    number: '02',
    title: 'Frontend Development',
    filterLabel: 'Frontend',
    description: 'Building responsive, interactive, and user-friendly interfaces.',
    iconName: 'Globe',
    items: [
      { name: 'HTML5', code: 'H5', stage: 'core', note: 'Semantic accessible document structure' },
      { name: 'CSS3', code: 'C3', stage: 'core', note: 'Responsive layouts, Flexbox & Grid' },
      { name: 'JavaScript', code: 'JS', stage: 'core', note: 'Interactive DOM, fetch API & UI logic' },
      { name: 'React.js', code: 'Re', stage: 'exploring', note: 'Component architecture & hooks' },
      { name: 'Next.js', code: 'Next', stage: 'exploring', note: 'Full-stack React framework & routing' },
      { name: 'Tailwind CSS', code: 'TW', stage: 'exploring', note: 'Utility-first responsive styling' },
      { name: 'Leaflet.js', code: 'Lf', stage: 'exploring', note: 'Interactive geospatial dashboards' },
    ],
  },
  {
    id: 'backend',
    number: '03',
    title: 'Backend Development',
    filterLabel: 'Backend',
    description: 'Server-side programming, APIs, routing, and application architecture.',
    iconName: 'Server',
    items: [
      { name: 'Node.js', code: 'Nj', stage: 'exploring', note: 'JavaScript server runtime' },
      { name: 'Express.js', code: 'Ex', stage: 'exploring', note: 'Minimal Node.js REST API framework' },
      { name: 'Python Flask', code: 'Fl', stage: 'core', note: 'Full-stack routing & MySQL integration' },
      { name: 'FastAPI', code: 'FA', stage: 'exploring', note: 'High-speed async APIs for AI/ML' },
      { name: 'REST APIs', code: 'API', stage: 'core', note: 'Clean JSON endpoints & CRUD services' },
    ],
  },
  {
    id: 'databases',
    number: '04',
    title: 'Databases & Data Management',
    filterLabel: 'Databases',
    description: 'Relational databases, document storage, and data modeling.',
    iconName: 'Database',
    items: [
      { name: 'MySQL', code: 'SQL', stage: 'core', note: 'Triggers, functions & cursor procedures' },
      { name: 'MongoDB', code: 'MDB', stage: 'exploring', note: 'Document collections & schemas' },
      { name: 'PostgreSQL', code: 'PG', stage: 'exploring', note: 'Structured relational database design' },
      { name: 'Supabase', code: 'SB', stage: 'exploring', note: 'Managed Postgres backend platform' },
      { name: 'Prisma', code: 'Pr', stage: 'exploring', note: 'Type-safe ORM & schema migrations' },
      { name: 'MySQL Workbench', code: 'WB', stage: 'core', note: 'Schema & stored procedure modeling' },
    ],
  },
  {
    id: 'ai-ml',
    number: '05',
    title: 'AI, Machine Learning & GenAI',
    filterLabel: 'AI / ML',
    description: 'Building intelligent applications, predictive models, and AI-powered solutions.',
    iconName: 'BrainCircuit',
    items: [
      { name: 'Scikit-learn', code: 'SK', stage: 'exploring', note: 'Regression, classification & pipelines' },
      { name: 'Random Forest', code: 'RF', stage: 'exploring', note: 'Ensemble decision tree modeling' },
      { name: 'Gradient Boosting', code: 'GB', stage: 'exploring', note: 'Boosted tree regression & forecasting' },
      { name: 'XGBoost', code: 'XG', stage: 'exploring', note: 'High-accuracy gradient boosting' },
      { name: 'LightGBM', code: 'LG', stage: 'exploring', note: 'Fast histogram-based boosting' },
      { name: 'LangChain', code: 'LC', stage: 'exploring', note: 'LLM orchestration & prompt chains' },
      { name: 'LangGraph', code: 'LGp', stage: 'exploring', note: 'Stateful multi-step agent graphs' },
      { name: 'LLMs', code: 'LLM', stage: 'exploring', note: 'Large language model workflows' },
      { name: 'RAG', code: 'RAG', stage: 'exploring', note: 'Retrieval-augmented generation' },
      { name: 'Qdrant', code: 'Qd', stage: 'exploring', note: 'Vector database for semantic search' },
      { name: 'Ollama', code: 'Ol', stage: 'exploring', note: 'Local offline LLM inference' },
      { name: 'QAOA', code: 'Q', stage: 'exploring', note: 'Quantum-inspired optimization concepts' },
    ],
  },
  {
    id: 'analytics',
    number: '06',
    title: 'Data Analytics & Visualization',
    filterLabel: 'Data Analytics',
    description: 'Extracting patterns, analyzing datasets, and generating insights.',
    iconName: 'BarChart3',
    items: [
      { name: 'NumPy', code: 'Np', stage: 'exploring', note: 'Vectorized numerical computing' },
      { name: 'Pandas', code: 'Pd', stage: 'exploring', note: 'Data cleaning & tabular analysis' },
      { name: 'Power BI', code: 'BI', stage: 'exploring', note: 'Interactive KPI & visual dashboards' },
      { name: 'Plotly', code: 'Pl', stage: 'exploring', note: 'Interactive browser data charts' },
      { name: 'EDA', code: 'ED', stage: 'exploring', note: 'Exploratory Data Analysis & insights' },
      { name: 'Data Preprocessing', code: 'DP', stage: 'exploring', note: 'Cleaning, scaling & feature prep' },
      { name: 'Data Visualization', code: 'DV', stage: 'exploring', note: 'Storytelling with clean visual charts' },
    ],
  },
  {
    id: 'dsa',
    number: '07',
    title: 'DSA & Problem Solving',
    filterLabel: 'DSA',
    description: 'Algorithmic foundations and logical thinking.',
    iconName: 'Terminal',
    items: [
      { name: 'Arrays', code: 'Ar', stage: 'core', note: 'Traversal, prefix sums & rotations' },
      { name: 'Strings', code: 'St', stage: 'core', note: 'Parsing, patterns & search/replace' },
      { name: 'Hashing', code: 'Hs', stage: 'core', note: 'Frequency maps & O(1) lookups' },
      { name: 'Two Pointers', code: '2P', stage: 'core', note: 'Sliding windows & linear scans' },
      { name: 'Sorting Algorithms', code: 'Sr', stage: 'core', note: 'Partitioning & comparison techniques' },
      { name: 'Basic DP', code: 'DP', stage: 'exploring', note: 'Memoization & optimal substructure' },
      { name: 'DSA', code: 'DSA', stage: 'core', note: 'Data Structures & Algorithms practice' },
    ],
  },
  {
    id: 'iot',
    number: '08',
    title: 'IoT & Embedded Systems',
    filterLabel: 'IoT',
    description: 'Connecting microcontrollers, sensors, and intelligent hardware systems.',
    iconName: 'Cpu',
    items: [
      { name: 'ESP32', code: 'E32', stage: 'exploring', note: 'Wi-Fi / BLE microcontroller nodes' },
      { name: 'ESP8266', code: 'E82', stage: 'exploring', note: 'Connected IoT data transmission' },
      { name: 'Arduino Uno R3', code: 'Au', stage: 'core', note: 'Embedded C++ sensor prototyping' },
      { name: 'Sensors & Actuators', code: 'Sn', stage: 'core', note: 'Water quality & control outputs' },
      { name: 'IoT Automation', code: 'IoT', stage: 'exploring', note: 'Automated threshold monitoring' },
      { name: 'Embedded Systems', code: 'Em', stage: 'core', note: 'Firmware & hardware interfacing' },
      { name: 'MQTT', code: 'MQ', stage: 'exploring', note: 'Lightweight IoT messaging protocol' },
      { name: 'ESP32-CAM', code: 'CAM', stage: 'exploring', note: 'Embedded camera & streaming nodes' },
    ],
  },
  {
    id: 'cloud',
    number: '09',
    title: 'Cloud & DevOps',
    filterLabel: 'Cloud & DevOps',
    description: 'Cloud fundamentals, containerization, and development workflows.',
    iconName: 'Cloud',
    items: [
      { name: 'AWS', code: 'aws', stage: 'exploring', note: 'Cloud deployment & service basics' },
      { name: 'Docker', code: 'Dk', stage: 'exploring', note: 'Container fundamentals & images' },
      { name: 'Git', code: 'Git', stage: 'core', note: 'Version control & branching' },
      { name: 'GitHub', code: 'GH', stage: 'core', note: 'Repositories at Fakruddin-Coder' },
    ],
  },
  {
    id: 'tools',
    number: '10',
    title: 'Development Tools & Platforms',
    filterLabel: 'Tools',
    description: 'Daily environments for coding, testing, and application development.',
    iconName: 'Wrench',
    items: [
      { name: 'Visual Studio Code', code: 'VS', stage: 'core', note: 'Primary development environment' },
      { name: 'Jupyter Notebook', code: 'Jp', stage: 'exploring', note: 'Notebooks for ML experiments' },
      { name: 'Anaconda', code: 'Ana', stage: 'exploring', note: 'Python environments & data packages' },
      { name: 'Streamlit', code: 'St', stage: 'exploring', note: 'Rapid interactive data/ML web apps' },
      { name: 'Vite', code: 'Vt', stage: 'core', note: 'Fast modern frontend build tool' },
      { name: 'Google Colab', code: 'Col', stage: 'exploring', note: 'Cloud GPU notebooks for ML training' },
    ],
  },
]

export const SKILL_CONNECTIONS = [
  {
    projectId: 'turf-booking-system',
    stack: 'Flask, JS & MySQL Procedures',
    projectTitle: 'Turf Booking System',
    summary: 'Conflict-free reservation logic powered by triggers, functions & cursors',
  },
  {
    projectId: 'aquanova',
    stack: 'ESP32, ESP32-CAM & Sensors',
    projectTitle: 'AquaNova',
    summary: 'Real-time smart aquarium water-quality telemetry & alert dashboard',
  },
  {
    projectId: 'autoprice-ai',
    stack: 'Python, Pandas & Scikit-learn',
    projectTitle: 'AutoPrice AI',
    summary: 'Supervised ML regression pipeline estimating resale vehicle valuations',
  },
  {
    projectId: 'lawlite',
    stack: 'Python Flask & MySQL',
    projectTitle: 'Lawlite',
    summary: 'Dynamic legal information platform with structured relational storage',
  },
]

export const LEARNING_TRACKS = [
  {
    id: 'sql',
    title: 'Advanced SQL & Data Modeling',
    badge: 'Databases • In Progress',
    detail: 'CTEs, window functions, indexing, relational schemas, and analytical query patterns.',
  },
  {
    id: 'ml',
    title: 'Applied ML & Forecasting',
    badge: 'AI / ML • Active Track',
    detail: 'Model evaluation, feature engineering, regression pipelines, and demand forecasting.',
  },
  {
    id: 'iot',
    title: 'Connected IoT Dashboards',
    badge: 'Embedded • Experimenting',
    detail: 'Real-time ESP32 sensor pipelines paired with lightweight web APIs and alert logic.',
  },
  {
    id: 'cloud',
    title: 'Cloud & Container Basics',
    badge: 'DevOps • Exploring',
    detail: 'Containerizing Flask/FastAPI apps with Docker and deploying cleanly to cloud platforms.',
  },
]

/* ==========================================
   DEDICATED EDUCATION PAGE DATA
   ========================================== */
export const EDUCATION_RECORDS = [
  {
    id: 'btech',
    code: 'SCOE',
    status: 'Pursuing',
    badge: 'B.Tech Undergraduate',
    institution: 'Sanjivani College of Engineering, Kopargaon',
    degree: 'Bachelor of Technology (B.Tech) — Computer Engineering',
    period: '2024–2028',
    location: 'Kopargaon, Maharashtra, India',
    score: 'CGPA: 9.26',
    summary:
      'Pursuing undergraduate engineering studies in Computer Engineering (SPPU) with a strong academic standing and hands-on focus across Full-Stack Development, AI/ML, IoT systems, and Software Engineering.',
  },
  {
    id: 'mhtcet',
    code: 'CET',
    status: 'Entrance',
    badge: 'State Entrance Exam',
    institution: 'MHT-CET (Engineering)',
    degree: 'Maharashtra Common Entrance Test',
    period: '2024',
    location: 'Maharashtra',
    score: '94.95%ile',
    summary: 'Secured 94.95 percentile in MHT-CET engineering entrance examination.',
  },
  {
    id: 'hsc',
    code: 'HSC',
    status: 'Completed',
    badge: '12th Grade • Science',
    institution: 'K.B. Rohamare Jr. College, Kopargaon',
    degree: 'HSC (Science)',
    period: 'Higher Secondary',
    location: 'Kopargaon, Maharashtra',
    score: '79%',
    summary: 'Completed Higher Secondary Certificate in the Science stream.',
  },
  {
    id: 'ssc',
    code: 'SSC',
    status: 'Completed',
    badge: '10th Grade',
    institution: 'Shirdi Urdu High School, Shirdi',
    degree: 'SSC',
    period: 'Secondary School',
    location: 'Shirdi, Maharashtra',
    score: '85.20%',
    summary: 'Built a strong foundational grasp of Mathematics and Science.',
  },
]

export const DEGREE_PROGRESSION = [
  {
    id: 'fy',
    stage: 'First Year',
    title: 'First Year — B.Tech Computer Engineering',
    status: 'Completed Progression',
    short:
      'Built core engineering fundamentals, mathematical reasoning, and foundational programming logic in C and Python.',
    focus: 'Core Engineering • Programming Fundamentals • Discrete Math',
    detail:
      'Strengthened foundational problem-solving, structured programming, and logical thinking across core first-year engineering coursework.',
  },
  {
    id: 'sy',
    stage: 'Second Year',
    title: 'Second Year — B.Tech Computer Engineering',
    status: 'Completed Progression',
    short:
      'Deepened CS fundamentals including Data Structures, OOP, DBMS, SQL triggers/procedures, and early full-stack web builds.',
    focus: 'DSA • OOP • DBMS • Web Development',
    detail:
      'Applied database engineering, object-oriented design, and algorithmic concepts in hands-on labs and practical builds like Lawlite and Turf Booking System.',
  },
  {
    id: 'ty',
    stage: 'Third Year',
    title: 'Third Year — B.Tech Computer Engineering',
    status: 'Current Level',
    short:
      'Current stage focusing on applied engineering across Full-Stack systems, AI/ML modeling, IoT hardware, and independent projects.',
    focus: 'Applied Engineering • AI / ML • Full-Stack • IoT',
    detail:
      'Combining coursework in Computer Networks, Software Engineering, and ML with real-world builds such as AquaNova, AutoPrice AI, Student Hub, and SmartRent.',
  },
  {
    id: 'be',
    stage: 'Final Year',
    title: 'Final Year — Capstone & Industry Readiness',
    status: 'Upcoming • 2028',
    short:
      'Targeting impactful capstone architecture, internships, and production-grade software engineering roles.',
    focus: 'Capstone • Internships • System Design',
    detail:
      'Preparing for full-time software engineering opportunities with strong fundamentals, scalable architecture skills, and a deep project portfolio.',
  },
]

export const CORE_CS_INTERESTS = [
  { title: 'Data Structures and Algorithms', iconName: 'GitFork' },
  { title: 'Database Management Systems', iconName: 'Database' },
  { title: 'Computer Networks', iconName: 'Network' },
  { title: 'Artificial Intelligence', iconName: 'BrainCircuit' },
  { title: 'Machine Learning', iconName: 'Cpu' },
  { title: 'Data Analytics', iconName: 'BarChart3' },
  { title: 'Software Engineering', iconName: 'Code2' },
  { title: 'IoT & Embedded Systems', iconName: 'Wifi' },
]

/* ==========================================
   DEDICATED ACHIEVEMENTS & CERTIFICATIONS PAGE DATA
   ========================================== */
export const ACHIEVEMENT_CATEGORIES = [
  'All',
  'Achievements',
  'Hackathons',
  'Courses',
  'Events',
  'Workshops',
]

export const ACHIEVEMENT_SEMESTERS = ['All', 'Sem 5', 'Sem 4', 'Sem 3', 'Sem 2']

export const ACHIEVEMENTS_CERTIFICATES = [
  {
    id: 'flipkart-grid-8',
    title: 'Flipkart GRiD 8.0 — National Semi-Finalist',
    shortTitle: 'Flipkart GRiD 8.0',
    issuer: 'Flipkart Early Careers',
    date: 'Sep 25, 2026',
    semester: 'Sem 5',
    category: 'Achievements',
    badge: 'National Semi-Finalist',
    featured: true,
    image: '/certificates/flipkart_grid_8.jpg',
    driveUrl: 'https://drive.google.com/file/d/1VPCg69iDQ4sliBgpdi294RaTpXLJzgVU/view?usp=drivesdk',
    credentialId: null,
    verifyUrl: null,
    signatory: 'Seema Nair, CHRO — Flipkart',
    description:
      'Awarded Certificate of Achievement as a National Semi-Finalist in Flipkart GRiD 8.0: Prompt the Future, representing Sanjivani College of Engineering, Kopargaon.',
    tags: ['National Competition', 'Semi-Finalist', 'Problem Solving'],
  },
  {
    id: 'nptel-ebusiness',
    title: 'E-Business — Elite + Silver',
    shortTitle: 'NPTEL E-Business',
    issuer: 'NPTEL • IIT Kharagpur (SWAYAM)',
    date: 'Jul–Oct 2026',
    semester: 'Sem 5',
    category: 'Courses',
    badge: 'Elite • Silver • 76%',
    featured: true,
    image: '/certificates/nptel_ebusiness.jpg',
    driveUrl: 'https://drive.google.com/file/d/1xMT645OvPhOQkjJsZ3FMVviaOEVbqaCo/view?usp=drivesdk',
    credentialId: 'NPTEL26MC134S970700059',
    verifyUrl: null,
    signatory: 'Prof. Haimanti Banerji, Coordinator — IIT Kharagpur',
    description:
      'Completed the 12-week NPTEL online certification course in E-Business with a consolidated score of 76% (25/25 in Online Assignments, 51/75 in Proctored Exam) among 9,396 registered candidates. 4 credits recommended.',
    tags: ['NPTEL', 'IIT Kharagpur', '12 Weeks', '4 Credits'],
  },
  {
    id: 'generative-ai-google-cloud',
    title: 'Introduction to Generative AI',
    shortTitle: 'Intro to Generative AI',
    issuer: 'Google Cloud via Simplilearn SkillUP',
    date: 'Nov 18, 2026',
    semester: 'Sem 5',
    category: 'Courses',
    badge: 'Google Cloud',
    featured: false,
    image: '/certificates/generative_ai.jpg',
    driveUrl: 'https://drive.google.com/file/d/1TXW3Pxq_ZQbXcT4zVTe0zO80SZvvoKLI/view?usp=drivesdk',
    credentialId: '11047197',
    verifyUrl: null,
    signatory: 'Krishna Kumar, CEO — Simplilearn',
    description:
      'Completed the Google Cloud course Introduction to Generative AI on the Simplilearn SkillUP platform, exploring core generative AI principles, LLMs, and practical AI applications.',
    tags: ['Generative AI', 'Google Cloud', 'LLMs'],
  },
  {
    id: 'vortexa-3-hackathon',
    title: 'VORTEXA 3.0 — 12-Hour Hackathon',
    shortTitle: 'VORTEXA 3.0',
    issuer: 'D. Y. Patil Institute of Technology, Pune',
    date: '2026',
    semester: 'Sem 5',
    category: 'Hackathons',
    badge: '12-Hour Hackathon',
    featured: false,
    image: '/certificates/vortexa_3.jpg',
    driveUrl: 'https://drive.google.com/file/d/1AL2PPcl4vYvZkPGESC7PQb165xTFS23W/view?usp=drivesdk',
    credentialId: null,
    verifyUrl: null,
    signatory: 'Dr. Shubhangi Vairagar (HOD AI&DS) & Dr. Nitin P. Sherje (Principal)',
    description:
      'Awarded Certificate of Appreciation for participating in VORTEXA 3.0, a 12-Hour Hackathon hosted by the Department of Artificial Intelligence & Data Science and AI & Research Society (AIRS).',
    tags: ['Hackathon', 'AI & DS', 'Team Collaboration'],
  },
  {
    id: 'dadb-iot',
    title: 'Internet of Things (IoT)',
    shortTitle: 'DADB Internet of Things',
    issuer: 'DADB — German Academy of Digital Education',
    date: 'Sep 8, 2026',
    semester: 'Sem 5',
    category: 'Courses',
    badge: 'Course Completion',
    featured: false,
    image: '/certificates/dadb.jpg',
    driveUrl: 'https://drive.google.com/file/d/1X4OOkJAfr6j8BDhdVktRPZqzBaPynlDf/view?usp=drivesdk',
    credentialId: null,
    verifyUrl: null,
    signatory: 'Torsten Herfert (CEO, DADB) & Prof. Dr.-Ing. Norbert Gronau',
    description:
      'Successfully completed the Internet of Things certification program by the German Academy of Digital Education (DADB), reinforcing connected systems and embedded architecture fundamentals.',
    tags: ['IoT', 'Embedded Systems', 'Digital Education'],
  },
  {
    id: 'udemy-ai-ml-dl',
    title: 'Artificial Intelligence with Machine Learning & Deep Learning',
    shortTitle: 'AI, ML & Deep Learning',
    issuer: 'Udemy — OAK Academy Team',
    date: 'Jul 24, 2026',
    semester: 'Sem 5',
    category: 'Courses',
    badge: '67 Total Hours',
    featured: false,
    image: '/certificates/ai_ml_udemy.jpg',
    driveUrl: 'https://drive.google.com/file/d/1VJRPYFTYfGrL1xRADRnvpOhLCDHm_wJj/view?usp=drivesdk',
    credentialId: 'UC-e614668d-231a-40d0-a212-ae802549e7e4',
    verifyUrl: 'https://ude.my/UC-e614668d-231a-40d0-a212-ae802549e7e4',
    signatory: 'Oak Academy, OAK Academy Team',
    description:
      'Completed a comprehensive 67-hour hands-on program covering Artificial Intelligence, Machine Learning algorithms, and Deep Learning workflows.',
    tags: ['AI / ML', 'Deep Learning', '67 Hours'],
  },
  {
    id: 'quizoff-2026',
    title: "QuizOff 2026: India's Biggest AI Quiz",
    shortTitle: 'QuizOff 2026',
    issuer: 'CampusCrew • Unstop',
    date: 'Jul 19, 2026',
    semester: 'Sem 5',
    category: 'Events',
    badge: '525,000+ Students',
    featured: false,
    image: '/certificates/ai_quiz_2026.jpg',
    driveUrl: 'https://drive.google.com/file/d/1Y-sDuE4SDy4ShorbyJM1CGY6hyblmmB9/view?usp=drivesdk',
    credentialId: null,
    verifyUrl: null,
    signatory: 'Aaradhya Gupta, Founder — CampusCrew',
    description:
      "Recognized among the select students who competed in QuizOff 2026: India's Biggest AI Quiz on Unstop, featuring 525,000+ students from 48,500+ institutions across 35+ countries.",
    tags: ['AI Quiz', 'Unstop', 'Global Event'],
  },
  {
    id: 'sanjivani-ai-nexus',
    title: 'Sanjivani AI Nexus Hackathon 2026',
    shortTitle: 'AI Nexus Hackathon',
    issuer: 'AI Club, Sanjivani College of Engineering',
    date: 'Apr 20, 2026',
    semester: 'Sem 4',
    category: 'Hackathons',
    badge: 'Hackathon',
    featured: false,
    image: '/certificates/ai_nexus.jpg',
    driveUrl: 'https://drive.google.com/file/d/1flunxzKupENSi24c819saDOhVUZQ94Dk/view?usp=drivesdk',
    credentialId: null,
    verifyUrl: null,
    signatory: 'Dr. M. A. Jawale (HoD) & Dr. R. A. Kapgate (Director)',
    description:
      'Participated in the Sanjivani AI Nexus Hackathon 2026 organized by the AI Club at SCOE Kopargaon, showcasing creativity and real-world AI problem-solving skills.',
    tags: ['Hackathon', 'Artificial Intelligence', 'SCOE'],
  },
  {
    id: 'nptel-employment-comm',
    title: 'Employment Communication A Lab Based Course — Elite',
    shortTitle: 'NPTEL Communication',
    issuer: 'NPTEL • IIT Kharagpur (SWAYAM)',
    date: 'Jan–Mar 2026',
    semester: 'Sem 4',
    category: 'Courses',
    badge: 'Elite • 63%',
    featured: false,
    image: '/certificates/nptel_employment_comm.jpg',
    driveUrl: 'https://drive.google.com/file/d/1z0Gvv_Ys8Y8EciR6E84JLwyXJU1DH_ky/view?usp=drivesdk',
    credentialId: 'NPTEL26HS60S160300224',
    verifyUrl: null,
    signatory: 'Prof. Haimanti Banerji, Coordinator — IIT Kharagpur',
    description:
      'Completed the 8-week NPTEL lab-based course with Elite certification and a consolidated score of 63% (22.75/25 in Online Assignments, 40.5/75 in Proctored Exam) among 3,533 certified candidates. 3 credits recommended.',
    tags: ['NPTEL', 'IIT Kharagpur', '8 Weeks', '3 Credits'],
  },
  {
    id: 'innomatics-workshop',
    title: 'Data Science & AI Career Readiness Workshop',
    shortTitle: 'Innomatics AI Workshop',
    issuer: 'Innomatics Research Labs',
    date: 'Feb 21, 2026',
    semester: 'Sem 4',
    category: 'Workshops',
    badge: 'Workshop',
    featured: false,
    image: '/certificates/innomatics_research_lab.jpg',
    driveUrl: 'https://drive.google.com/file/d/18Jdbqk2JyhFkIzKyJjzqsYtOj1M6Oedq/view?usp=drivesdk',
    credentialId: null,
    verifyUrl: null,
    signatory: 'Kanav Bansal, CTO — Innomatics Research Labs',
    description:
      'Actively participated in the Data Science & AI Career Readiness Workshop conducted by Innomatics Research Labs, partnered with NASSCOM Foundation and FutureSkills Prime.',
    tags: ['Data Science', 'AI', 'Workshop'],
  },
  {
    id: 'dipex-2026',
    title: 'DIPEX-2026 — Idea Presentation Round (Agrisense AI)',
    shortTitle: 'DIPEX-2026',
    issuer: 'SRIJAN • ABVP • Sanjivani University',
    date: 'Feb 14, 2026',
    semester: 'Sem 4',
    category: 'Events',
    badge: 'Agrisense AI',
    featured: false,
    image: '/certificates/dipex.jpg',
    driveUrl: 'https://drive.google.com/file/d/1J_f9PMbAF1Hf2GJr_HVf3a2aN6ofO6ld/view?usp=drivesdk',
    credentialId: null,
    verifyUrl: null,
    signatory: 'Dr. A. G. Thakur (VC) & Shri. Kanak Kawadiwale (Convenor)',
    description:
      'Presented under the theme Agrisense AI in the Idea Presentation Round of DIPEX-2026 (Nashik / Ahilyanagar Region) hosted at Sanjivani University, Kopargaon.',
    tags: ['Idea Presentation', 'Agrisense AI', 'State Exhibition'],
  },
  {
    id: 'simplilearn-math-ds',
    title: 'Mathematics for Data Science',
    shortTitle: 'Math for Data Science',
    issuer: 'Simplilearn SkillUP',
    date: 'Oct 25, 2025',
    semester: 'Sem 3',
    category: 'Courses',
    badge: 'Course Completion',
    featured: false,
    image: '/certificates/simplilearn.jpg',
    driveUrl: 'https://drive.google.com/file/d/1j3P1UpMfNw-_CQ-48cwTIwgusgaGDukC/view?usp=drivesdk',
    credentialId: '9234507',
    verifyUrl: null,
    signatory: 'Krishna Kumar, CEO — Simplilearn',
    description:
      'Completed the Mathematics for Data Science online course covering quantitative foundations essential for machine learning and statistical data analysis.',
    tags: ['Mathematics', 'Data Science', 'Foundations'],
  },
  {
    id: 'coder-kesari-2k25',
    title: 'Coder Kesari 2k25 — Top 25% Performers',
    shortTitle: 'Coder Kesari 2k25',
    issuer: 'CSI Student Branch • SCOE Kopargaon',
    date: 'Aug 29, 2025',
    semester: 'Sem 3',
    category: 'Achievements',
    badge: 'Top 25%',
    featured: true,
    image: '/certificates/code_kesri.jpg',
    driveUrl: 'https://drive.google.com/file/d/1KQVg0bzKh8zbeGmlfwq5HjtRYDm-wlTR/view?usp=drivesdk',
    credentialId: null,
    verifyUrl: null,
    signatory: 'Dr. Y. S. Deshmukh (CSI Coordinator) & Dr. M. A. Jawale (HoD)',
    description:
      'Distinguished performance in Coder Kesari 2k25 organized by the Computer Society of India (CSI), Kopargaon, securing a rank among the top 25% performers.',
    tags: ['Coding Contest', 'Top 25%', 'CSI'],
  },
  {
    id: 'nlpc-2025',
    title: 'National Level Project Competition (NLPC 2024–25)',
    shortTitle: 'NLPC 2024–25',
    issuer: 'AISSMS IOIT, Pune',
    date: 'May 9, 2025',
    semester: 'Sem 2',
    category: 'Events',
    badge: 'National Level',
    featured: false,
    image: '/certificates/nlpc25_participation.jpg',
    driveUrl: 'https://drive.google.com/file/d/19dDkNDw_BCejB0GQzGU9kx51S8vwH76M/view?usp=drivesdk',
    credentialId: null,
    verifyUrl: null,
    signatory: 'Dr. P. G. Musrif (HOD) & Dr. P. B. Mane (Principal)',
    description:
      'Actively participated in the NEXT GEN "National Level Project Competition 2024–25" organized by the Department of Engineering Sciences at AISSMS Institute of Information Technology, Pune.',
    tags: ['Project Competition', 'National Level', 'Pune'],
  },
  {
    id: 'hackerrank-problem-solving',
    title: 'Problem Solving (Basic)',
    shortTitle: 'HackerRank Problem Solving',
    issuer: 'HackerRank',
    date: 'Apr 27, 2025',
    semester: 'Sem 2',
    category: 'Courses',
    badge: 'Skill Verified',
    featured: false,
    image: '/certificates/problem_solving_basic.jpg',
    driveUrl: 'https://drive.google.com/file/d/1xPjljogLvTYdeq4_JnYHQnWTx_2Cq2Kh/view?usp=drivesdk',
    credentialId: '65D4F2E3468A',
    verifyUrl: null,
    signatory: 'Harishankaran K, CTO — HackerRank',
    description:
      'Passed the HackerRank skill certification test in Problem Solving (Basic), demonstrating core data structures, algorithms, and logical coding proficiency.',
    tags: ['DSA', 'Algorithms', 'HackerRank'],
  },
  {
    id: 'hackerrank-css',
    title: 'CSS (Basic)',
    shortTitle: 'HackerRank CSS',
    issuer: 'HackerRank',
    date: 'Feb 9, 2025',
    semester: 'Sem 2',
    category: 'Courses',
    badge: 'Skill Verified',
    featured: false,
    image: '/certificates/css_certificate.jpg',
    driveUrl: 'https://drive.google.com/file/d/1vc9Vc7Pc9L8UOokAmWnT0xgt20DmpkdV/view?usp=drivesdk',
    credentialId: '8A2668DA38FA',
    verifyUrl: null,
    signatory: 'Harishankaran K, CTO — HackerRank',
    description:
      'Passed the HackerRank skill certification test in CSS (Basic), validating styling, layout, responsive design, and frontend fundamentals.',
    tags: ['CSS', 'Frontend', 'HackerRank'],
  },
]

/* ==========================================
   DEDICATED EXPERIENCE PAGE DATA
   ========================================== */
export const EXPERIENCE_TIMELINE_MILESTONES = [
  {
    id: 'independent-engineering',
    period: '2025 – Present',
    badge: 'Project Engineering',
    title: 'Independent Full-Stack, IoT & AI/ML Builder',
    org: 'Personal & Academic Builds • SCOE Kopargaon',
    description:
      'Architecting end-to-end systems including QuantumGrid AI (FastAPI + QAOA + Leaflet.js), AquaNova (ESP32 water-quality telemetry), Turf Booking System (Flask + MySQL triggers & procedures), and AutoPrice AI.',
  },
  {
    id: 'competitions-hackathons',
    period: '2025 – 2026',
    badge: 'Competitions & Hackathons',
    title: 'National Semi-Finalist & Hackathon Participant',
    org: 'Flipkart GRiD 8.0 • VORTEXA 3.0 • AI Nexus • DIPEX-2026',
    description:
      'Reached National Semi-Finalist in Flipkart GRiD 8.0, ranked Top 25% in CSI Coder Kesari 2k25, presented Agrisense AI at DIPEX-2026, and built rapid prototypes in 12-hour hackathons.',
  },
  {
    id: 'structured-learning',
    period: '2025 – 2026',
    badge: 'Verified Upskilling',
    title: 'Continuous Technical Certification Track',
    org: 'NPTEL (IIT Kharagpur) • Google Cloud • DADB • HackerRank',
    description:
      'Earned 16 verified credentials spanning E-Business (Elite + Silver, 76%), Generative AI, Internet of Things, 67-hour AI/ML/DL coursework, and HackerRank DSA & CSS assessments.',
  },
]

export const EXPERIENCE_PROJECT_HIGHLIGHTS = [
  {
    projectId: 'quantumgrid-ai',
    source: 'projects',
    eyebrow: 'AI & QUANTUM OPTIMIZATION',
    title: 'QuantumGrid AI — Smart Grid Optimizer',
    stack: ['Python', 'FastAPI', 'Leaflet.js', 'QAOA', 'Machine Learning', 'REST APIs'],
    cta: 'View QuantumGrid AI Case Study',
  },
  {
    projectId: 'aquanova',
    source: 'selected',
    eyebrow: 'IOT & EMBEDDED HARDWARE',
    title: 'AquaNova — Smart Aquarium Telemetry',
    stack: ['ESP32', 'ESP32-CAM', 'Sensors', 'C++', 'IoT Dashboard'],
    cta: 'View AquaNova Case Study',
  },
  {
    projectId: 'turf-booking-system',
    source: 'selected',
    eyebrow: 'FULL-STACK & DATABASE ENGINEERING',
    title: 'Turf Booking System — GreenField Arena',
    stack: ['Python', 'Flask', 'JavaScript', 'MySQL', 'Triggers', 'Stored Procedures'],
    cta: 'View Turf Booking Case Study',
  },
  {
    projectId: 'autoprice-ai',
    source: 'selected',
    eyebrow: 'AI / ML & DATA ANALYTICS',
    title: 'AutoPrice AI — Vehicle Price Predictor',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Regression', 'Web UI'],
    cta: 'View AutoPrice AI Case Study',
  },
]

export const EXPERIENCE_GROWTH_HABITS = [
  {
    title: 'Problem Solving',
    description:
      'Breaking ambiguous technical challenges into structured, testable engineering steps.',
    iconName: 'Puzzle',
  },
  {
    title: 'Technical Learning',
    description:
      'Continuously exploring full-stack, AI/ML, IoT hardware, and database tooling.',
    iconName: 'BookOpen',
  },
  {
    title: 'Collaboration',
    description:
      'Working alongside peers across team projects, lab builds, and hackathon sprints.',
    iconName: 'Users',
  },
  {
    title: 'Communication',
    description:
      'Explaining technical ideas, data findings, and system architectures clearly.',
    iconName: 'MessageSquare',
  },
  {
    title: 'Adaptability',
    description:
      'Learning unfamiliar frameworks, sensors, and problem domains systematically.',
    iconName: 'RefreshCw',
  },
  {
    title: 'Continuous Improvement',
    description:
      'Testing, reviewing, and refining implementations across every iteration.',
    iconName: 'TrendingUp',
  },
]
