import type { PortfolioData } from '@/types/portfolio';

/**
 * Single source of truth for all portfolio content.
 * Edit this file to update copy, links, projects, thesis details, or CV path
 * without modifying any UI components.
 */
export const portfolioData: PortfolioData = {
  personal: {
    name: 'Arshia Mosayebi',
    initials: 'AM',
    role: 'Computer Engineering Undergraduate | AI, Computer Vision & Systems Engineering',
    location: 'Isfahan, Iran',
    statusNote: 'B.Sc. Candidate · Expected May 2027',
    summary:
      'Computer Engineering undergraduate at Isfahan University of Technology (Top 20% of cohort) focused on efficient real-time computer vision and reliable systems-level software engineering.',
    // Place your profile photo at `public/profile.jpg` (falls back to initials if missing)
    avatarUrl: '/profile.jpg',
    avatarAlt: 'Portrait of Arshia Mosayebi',
    links: {
      email: 'arshi.mosi@gmail.com',
      github: 'https://github.com/Arshimo0',
      linkedin: 'https://linkedin.com/in/arshia-mosayebi',
      // Place your compiled PDF at `public/Arshia_Mosayebi_CV.pdf`
      cvUrl: '/Arshia_Mosayebi_CV.pdf',
    },
  },

  navItems: [
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
  ],

  // TODO: Refine your research overview and specific sub-topics as you finalize
  // target MSc labs, supervisors, and your B.Sc. thesis direction.
  research: {
    overview:
      'My academic interests sit at the intersection of Computer Vision, Deep Learning, and systems-level software engineering. I am particularly motivated by designing efficient, real-time visual models and translating machine learning research into dependable, resource-aware production software.',
    interests: [
      {
        title: 'Computer Vision & Deep Learning',
        description:
          'Modern detection architectures, representation learning, and empirical evaluation across accuracy and latency trade-offs.',
      },
      {
        title: 'Efficient Real-Time Visual Models',
        description:
          'Lightweight inference pipelines and architectural optimization aimed at practical deployment under compute constraints.',
      },
      {
        title: 'AI & Systems Engineering',
        description:
          'Bridging research prototypes with clean architecture, low-level performance awareness, and maintainable software tooling.',
      },
    ],
  },

  education: [
    {
      institution: 'Isfahan University of Technology (IUT)',
      institutionShort: 'IUT',
      degree: 'B.Sc. in Computer Engineering',
      field: 'Computer Engineering',
      location: 'Isfahan, Iran',
      expectedGraduation: 'Expected May 2027',
      gpa: '18.16',
      gpaScale: '20.00',
      rankLabel: 'Top 20%',
      rankDetail: 'Ranked 22nd out of 111 students',
      creditsCompleted: '105 / 140 credits completed (6 semesters)',
      coursework: ['Systems Programming', 'Network Security', 'Computer Architecture'],
    },
  ],

  experience: [
    {
      id: 'donyapardaz-intern',
      role: 'Software Engineering Intern',
      organization: 'Donyapardaz',
      location: 'Remote',
      period: 'Summer 2026',
      type: 'Industry',
      summary:
        'Contributed to ResearchHub, a layered ASP.NET Core backend platform structured around clean separation of concerns.',
      highlights: [
        'Worked across API, Application, Domain, and Infrastructure layers with OpenAPI/Swagger documentation.',
        'Focused on relational database modeling and backend system design for maintainable data workflows.',
      ],
      tags: ['ASP.NET Core', 'C#', 'OpenAPI', 'Relational DB', 'Clean Architecture'],
    },
    {
      id: 'iut-ta-se',
      role: 'Teaching Assistant — Software Engineering',
      organization: 'Isfahan University of Technology',
      organizationShort: 'IUT',
      location: 'Isfahan, Iran',
      period: 'Jan 2026 – May 2026',
      type: 'Academic',
      summary:
        'Supported undergraduate teams throughout the full software engineering project lifecycle.',
      highlights: [
        'Guided 45 students through requirements, architecture, implementation, and team delivery milestones.',
        'Evaluated Git workflows for 20 students and assisted with debugging, code reviews, and refactoring.',
      ],
      tags: ['Git Workflows', 'Code Review', 'Software Architecture', 'Mentoring'],
    },
    {
      id: 'iut-ta-bp',
      role: 'Teaching Assistant — Basic Programming Lab',
      organization: 'Isfahan University of Technology',
      organizationShort: 'IUT',
      location: 'Isfahan, Iran',
      period: 'Jan 2026 – May 2026',
      type: 'Academic',
      summary:
        'Led hands-on lab support for foundational programming concepts and problem-solving in C/C++.',
      highlights: [
        'Supported 30 students with C/C++ syntax, memory concepts, debugging strategies, and lab assignments.',
      ],
      tags: ['C', 'C++', 'Debugging', 'Teaching'],
    },
  ],

  projects: [
    {
      id: 'yolo-comparative-study',
      title: 'Real-Time Object Detection: A Comparative Study of YOLO Architectures',
      date: 'Apr 2026',
      category: 'AI / Vision',
      featured: true,
      summary:
        'Comparative technical study evaluating the evolution and accuracy-speed trade-offs of YOLOv1 through YOLOv7 architectures for real-time object detection.',
      highlights: [
        'Analyzed architectural shifts across single-stage detectors from YOLOv1 to YOLOv7.',
        'Implemented real-time webcam inference with OpenCV for empirical validation.',
      ],
      tags: ['Python', 'YOLOv1–v7', 'OpenCV', 'Google Colab'],
      // TODO: Add your GitHub repo URL, e.g. 'https://github.com/Arshimo0/yolo-comparative-study'
      repoUrl: undefined,
    },
    {
      id: 'riscv-simulator',
      title: 'RISC-V Microarchitecture Simulator',
      date: 'Jun 2025',
      category: 'Systems',
      featured: true,
      summary:
        'Engineered a 32-bit RISC-V (RV32IM) processor simulator featuring an interactive Qt UI for inspecting execution state cycle by cycle.',
      highlights: [
        'Implemented a 32-register file, byte-addressable memory model, and multi-cycle execution pipeline.',
        'Built a real-time Qt desktop interface to visualize register updates and instruction flow.',
      ],
      tags: ['C++', 'Qt Framework', 'RV32IM', 'Computer Architecture'],
      // TODO: Add your GitHub repo URL, e.g. 'https://github.com/Arshimo0/riscv-simulator'
      repoUrl: undefined,
    },
    {
      id: 'hak-cloud',
      title: 'HAK Cloud: Autonomous AI Infrastructure Platform',
      date: 'Jan 2026',
      category: 'Architecture',
      featured: false,
      summary:
        'End-to-end systems specification and architectural design for an autonomous AI infrastructure platform focused on cost optimization.',
      highlights: [
        'Authored Software Requirements Specification (SRS), user stories, and Use Case, Activity, and Component UML diagrams.',
        'Structured delivery around Agile and DevOps practices for scalable infrastructure cost management.',
      ],
      tags: ['System Architecture', 'UML', 'SRS', 'Agile / DevOps'],
      // TODO: Add your GitHub repo URL or documentation link when available
      repoUrl: undefined,
    },
    {
      id: 'enigma-xor-cipher',
      title: 'Enigma / XOR Cipher Web Tool',
      date: 'Sep 2025',
      category: 'Security',
      featured: false,
      summary:
        'Containerized full-stack web application implementing a custom symmetric XOR cipher for educational encryption and decryption workflows.',
      highlights: [
        'Designed a Flask web backend and custom symmetric XOR cipher logic.',
        'Packaged the application with Docker for reproducible local deployment.',
      ],
      tags: ['Python', 'Flask', 'Docker', 'Cryptography'],
      // TODO: Add your GitHub repo URL, e.g. 'https://github.com/Arshimo0/enigma-xor-cipher'
      repoUrl: undefined,
    },
    /*
     * TODO: B.Sc. Thesis Template — uncomment and fill in once ready:
     * {
     *   id: 'bsc-thesis',
     *   title: 'B.Sc. Thesis: [Your Thesis Title]',
     *   date: 'Expected May 2027',
     *   category: 'AI / Vision',
     *   featured: true,
     *   isThesis: true,
     *   summary:
     *     'Brief 1–2 sentence overview of the research problem, methodology, and expected contribution.',
     *   highlights: [
     *     'Supervisor: Dr. [Advisor Name], Department of Electrical & Computer Engineering, IUT.',
     *     'Key methodology / dataset / evaluation metric.',
     *   ],
     *   tags: ['Python', 'PyTorch', 'Computer Vision'],
     *   repoUrl: 'https://github.com/Arshimo0/bsc-thesis',
     *   demoUrl: undefined, // Paper, preprint, or slides PDF URL
     * },
     */
  ],

  skills: [
    {
      category: 'AI & Computer Vision',
      skills: ['YOLOv1–v7', 'OpenCV'],
    },
    {
      category: 'Languages',
      skills: ['C', 'C++', 'C#', 'Python', 'SQL (T-SQL)', 'x86 Assembly'],
    },
    {
      category: 'Systems & Backend',
      skills: [
        'ASP.NET Core',
        'Linux (Arch, WSL)',
        'Git',
        'Docker',
        'REST APIs',
        'SOLID',
        'Clean Code',
      ],
    },
    {
      category: 'Frameworks & Databases',
      skills: ['Flask', 'Qt Framework', 'SQL Server', 'Relational DB Design'],
    },
  ],
};
