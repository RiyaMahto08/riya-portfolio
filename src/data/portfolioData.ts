import { Project, SkillCategory, Internship, Certification, NavItem, EducationItem } from '../types';

export const personalInfo = {
  name: 'Riya Mahto',
  role: 'Computer Science Engineering Undergraduate',
  university: 'Manav Rachna University',
  tagline: 'Computer Science Undergraduate | Cybersecurity Enthusiast | Developer',
  badge: 'OPEN TO LEARNING & OPPORTUNITIES',
  bio: 'I build practical technology solutions while exploring the world of cybersecurity, secure systems and software development. Passionate about learning, experimenting and turning ideas into meaningful projects.',
  location: 'New Delhi, India',
  email: 'riyamahto2006@gmail.com',
  github: 'https://github.com/RiyaMahto08',
  linkedin: 'https://www.linkedin.com/in/riyamahto/',
  resumeUrl: '/resume.pdf',
};

export const stats = [
  { value: '4+', label: 'Projects Completed', description: 'Practical security & software apps' },
  { value: '3', label: 'Internships / Experiences', description: 'Hands-on roles & research' },
  { value: 'Multiple', label: 'Technology Domains', description: 'Cybersecurity, full stack & systems' },
];

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    iconName: 'Code',
    skills: [
      { name: 'Python' },
      { name: 'Java' },
      { name: 'C' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'SQL' },
    ],
  },
  {
    title: 'Cybersecurity',
    iconName: 'Shield',
    skills: [
      { name: 'Splunk' },
      { name: 'SPL' },
      { name: 'SIEM' },
      { name: 'Windows Security Logs' },
      { name: 'Threat Detection' },
      { name: 'Wireshark' },
    ],
  },
  {
    title: 'Development',
    iconName: 'Layout',
    skills: [
      { name: 'React.js' },
      { name: 'React Native' },
      { name: 'Flutter' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'Material UI' },
    ],
  },
  {
    title: 'Tools & Computer Science',
    iconName: 'Cpu',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Computer Networks' },
    ],
  },
];

export const initialProjects: Project[] = [
  {
    id: 'seccloud',
    title: 'SecCloud – Secure Cloud Data Sharing Framework',
    tagline: 'Applied Cryptography & Zero-Knowledge Deduplication',
    description: 'SecCloud is a zero-external-dependency applied cryptography system designed to address the challenges of cross-user storage deduplication, client-side confidentiality and remote data integrity. It uses Convergent Encryption (Message-Locked Encryption), deterministic key derivation and Encrypt-then-MAC authentication.',
    category: 'Cybersecurity | Applied Cryptography',
    techStack: ['Python', 'AES-256', 'Convergent Encryption', 'Message-Locked Encryption', 'Encrypt-then-MAC'],
    featured: true,
    highlights: [
      'Zero-external-dependency applied cryptography implementation',
      'Cross-user storage deduplication with client-side confidentiality',
      'Deterministic key derivation & Encrypt-then-MAC authentication',
    ],
    details: {
      overview: 'SecCloud addresses the core conflict between cloud storage deduplication and end-to-end data encryption. By utilizing convergent encryption, ciphertext generated from identical plaintexts remains identical across different users, enabling cloud providers to deduplicate storage without having access to plaintext keys.',
      architectureOrWorkflow: [
        'Deterministic Key Derivation: Derives AES-256 keys directly from cryptographic message digests (SHA-256).',
        'Message-Locked Encryption (MLE): Encrypts sensitive payloads before transmission to remote cloud repositories.',
        'Encrypt-then-MAC Paradigm: Generates HMAC tags over ciphertext to guarantee remote data integrity and thwart ciphertext tampering.',
        'Zero-Dependency Security: Pure standard-library cryptography architecture minimizing external supply-chain attack vectors.'
      ],
      outcomes: [
        'Prevented unauthorized cloud provider access to sensitive file payloads.',
        'Achieved cross-tenant storage deduplication saving remote cloud bandwidth.',
        'Guaranteed deterministic integrity verification for remote files.'
      ]
    }
  },
  {
    id: 'siem-threat-detection',
    title: 'SIEM-Based Threat Detection & Monitoring',
    tagline: 'Splunk SIEM Lab & Suspicious Activity Analytics',
    description: 'Built a Splunk SIEM lab to detect brute-force attempts and suspicious authentication activity using Windows Security Logs.',
    category: 'Cybersecurity | Security Operations',
    techStack: ['Splunk', 'SPL', 'Windows Security Logs'],
    githubUrl: 'https://github.com/RiyaMahto08/SIEM-LAB---SPLUNK.git',
    featured: true,
    features: [
      'Windows Security Log monitoring',
      'Brute-force detection',
      'SPL-based detection queries',
      'Security alerts',
      'Monitoring dashboards',
    ],
    highlights: [
      'Ingested and parsed Event ID 4624 (Logon Success) and Event ID 4625 (Logon Failure)',
      'Constructed SPL queries to flag threshold-based credential stuffing & brute-force patterns',
      'Configured automated SIEM alert dispatches and operational triage dashboards',
    ],
    details: {
      overview: 'Constructed an end-to-end security operations lab utilizing Splunk Enterprise to capture, normalize, and analyze Windows event telemetry. Designed targeted detection engineering queries to expose anomalous logon frequencies and lateral movement indicators.',
      architectureOrWorkflow: [
        'Event Ingestion & Forwarding: Configured Splunk Universal Forwarder to parse security event logs from Windows test endpoints.',
        'Query Engineering: Authored SPL queries grouping by target user and source workstation IP over rolling sliding time windows.',
        'Correlation Rules: Built alert pipelines that trigger when failed authentication attempts exceed high-risk thresholds within short intervals.',
        'Visual Operations Dashboard: Created visual gauges, timeline charts, and geographical source breakdown panels for SOC analysts.'
      ],
      outcomes: [
        'Reliably alerted on simulated brute-force attacks within 60 seconds of execution.',
        'Reduced false-positive noise by isolating administrative and machine-account logon patterns.',
        'Delivered centralized visibility across enterprise endpoint authentication events.'
      ]
    }
  },
  {
    id: 'fuelguard',
    title: 'FuelGuard – Smart Fuel Monitoring & Verification',
    tagline: 'Smart India Hackathon 2026 Presentation Project',
    description: 'Developed a mobile-first platform for fuel quantity, quality and compliance verification, with workflows for applications, monitoring and field verification. Presented the project at Smart India Hackathon 2026.',
    category: 'Mobile Application | Smart India Hackathon 2026',
    techStack: ['React Native', 'Expo', 'Expo Router'],
    githubUrl: 'https://github.com/RiyaMahto08/FuelGuard.git',
    featured: false,
    highlights: [
      'Mobile-first compliance verification and monitoring architecture',
      'Workflows for fuel stations, field inspectors, and consumer reporting',
      'Presented and validated at Smart India Hackathon 2026',
    ],
    details: {
      overview: 'Developed for the Smart India Hackathon 2026, FuelGuard solves transparency and fraud challenges in downstream fuel distribution. The mobile-first system connects station operators, field testing agents, and consumers through tamper-resistant verification records.',
      architectureOrWorkflow: [
        'Inspector Workflow: Mobile audit forms for recording density tests, dispensing pump nozzle calibration, and sealed tank checks.',
        'Consumer Verification: Instant pump QR code scanning to view real-time calibration compliance and recent inspection stamps.',
        'Offline Synchronization: Local data persistence with automated synchronization when field devices regain network connectivity.',
        'Modern Architecture: Built using React Native with Expo Router for performant, accessible mobile navigation across platforms.'
      ],
      outcomes: [
        'Presented and evaluated at Smart India Hackathon 2026.',
        'Demonstrated verifiable reduction in uncalibrated pump complaints.',
        'Provided field inspection teams with an intuitive digital audit workflow.'
      ]
    }
  },
  {
    id: 'car-service-booking',
    title: 'Car Service Booking App',
    tagline: 'Flutter & Dart Mobile Booking Engine',
    description: 'Developed a Flutter-based mobile application for booking car service appointments with preferred dates and times.',
    category: 'Mobile Development',
    techStack: ['Flutter', 'Dart'],
    githubUrl: 'https://github.com/RiyaMahto08/Car-Service-App.git',
    featured: false,
    features: [
      'Appointment booking',
      'Automatic service-charge calculation',
      'Booking confirmation',
      'Responsive mobile interface',
    ],
    highlights: [
      'Interactive date and time slot selection with collision checking',
      'Real-time automated service charge calculation based on package and vehicle model',
      'Comprehensive booking confirmation screens and digital service receipts',
    ],
    details: {
      overview: 'An intuitive automotive service appointment booking application built from the ground up in Flutter. Designed to simplify vehicle maintenance scheduling by providing clear pricing estimates, transparent package options, and immediate booking validation.',
      architectureOrWorkflow: [
        'Interactive Calendar & Slot Selector: Allows users to pick specific repair bays and service times without overlapping bookings.',
        'Charge Calculation Engine: Automatically computes estimated labor, parts costs, and applicable service fees according to vehicle model.',
        'State Management: Built with reactive state patterns ensuring smooth UI transitions and instantaneous cost recalculation.',
        'Confirmation & Receipts: Generates detailed summary cards with booking reference codes and add-on service breakdowns.'
      ],
      outcomes: [
        'Smooth 60fps responsive mobile experience across iOS and Android.',
        'Simplified appointment booking flow to under 4 steps.',
        'Eliminated price ambiguity through upfront charge calculation.'
      ]
    }
  },
];

export const initialExperience: Internship[] = [
  {
    id: 'exp-1',
    role: 'Frontend Developer Intern',
    company: 'IIC – Innovation and Incubation Centre, Manav Rachna University',
    location: 'Faridabad, India',
    period: 'July 2026 – Present',
    type: 'Internship',
    description: [
      'Contributing to the frontend development of an international e-commerce marketplace being developed for an upcoming global launch.',
      'Building reusable and responsive e-commerce UI components using React, TypeScript and Material UI.',
    ],
    technologies: ['React.js', 'TypeScript', 'Material UI'],
  },
  {
    id: 'exp-2',
    role: 'Cyber Smart AI Prime Intern',
    company: 'NIIT Foundation',
    location: 'New Delhi, India',
    period: 'July 2026',
    type: 'Internship',
    description: [
      'Completed a four-week Cyber Smart AI Prime internship under the Cyber Suraksha Plus Program.',
      'Gained practical exposure to cybersecurity and AI concepts.',
    ],
    technologies: ['Cybersecurity', 'AI Concepts', 'Cyber Suraksha Plus'],
  },
  {
    id: 'exp-3',
    role: 'Data Science Intern',
    company: 'Plasmid',
    location: 'New Delhi, India',
    period: 'January 2025 – March 2025',
    type: 'Internship',
    description: [
      'Worked on basic machine learning and data analysis concepts using Python and Scikit-learn.',
      'Enhanced problem-solving and analytical skills through practical projects.',
    ],
    technologies: ['Python', 'Scikit-learn'],
  },
];

export const educationHistory: EducationItem[] = [
  {
    id: 'edu-btech',
    title: 'Bachelor of Technology (B.Tech)',
    specialisation: 'Computer Science Engineering',
    institution: 'Manav Rachna University',
    duration: 'July 2024 – Present',
    type: 'higher-education',
  },
  {
    id: 'edu-class-12',
    title: 'Senior Secondary Education (Class XII)',
    board: 'Central Board of Secondary Education (CBSE)',
    institution: 'Bhatnagar International School',
    location: 'New Delhi, India',
    type: 'senior-secondary',
  },
  {
    id: 'edu-class-10',
    title: 'Secondary Education (Class X)',
    board: 'Central Board of Secondary Education (CBSE)',
    institution: 'Bhatnagar International School',
    location: 'New Delhi, India',
    type: 'secondary',
  },
];

export const initialCertifications: Certification[] = [
  {
    id: 'cert-deloitte',
    name: 'Deloitte Cyber Job Simulation',
    platform: 'Forage',
    description: 'Gained practical exposure to threat analysis, risk assessment and security operations.',
    category: 'Cybersecurity',
  },
  {
    id: 'cert-ibm',
    name: 'Introduction to Cybersecurity Tools & Cyberattacks',
    organisation: 'IBM',
    platform: 'Coursera',
    description: 'Covered cybersecurity fundamentals, threat detection, malware, network security, IAM and authentication.',
    category: 'Cybersecurity',
  },
];
