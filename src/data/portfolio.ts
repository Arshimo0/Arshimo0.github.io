import type { PortfolioData } from '@/types/portfolio';

/**
 * Single source of truth for all portfolio content.
 * Edit this file to update bio, links, projects, CV entries, or thesis details
 * without modifying any UI components.
 */
export const portfolioData: PortfolioData = {
  personal: {
    name: 'Arshia Mosayebi',
    initials: 'AM',
    subtitle: 'B.Sc. Computer Engineering, Isfahan University of Technology',
    role: 'Computer Engineering Undergraduate | AI, Computer Vision & Systems Engineering',
    affiliation: 'Isfahan University of Technology',
    location: 'Isfahan, Iran',
    statusNote: 'B.Sc. Candidate · Expected May 2027',
    summary:
      'Computer Engineering undergraduate at Isfahan University of Technology (Top 20% of cohort) focused on efficient real-time computer vision and reliable systems-level software engineering.',
    // Profile photo located at `public/profile.jpg` (falls back to AM monogram if missing)
    avatarUrl: '/profile.jpg',
    avatarAlt: 'Portrait of Arshia Mosayebi',
    links: {
      email: 'arshi.mosi@gmail.com',
      github: 'https://github.com/Arshimo0',
      linkedin: 'https://linkedin.com/in/arshia-mosayebi',
      // TODO: Replace with your Telegram URL (e.g. 'https://t.me/your_username')
      telegram: 'https://t.me/YOUR_TELEGRAM_HANDLE',
    },
  },

  navItems: [
    { label: 'About', to: '/' },
    { label: 'CV', to: '/cv' },
    { label: 'Projects', to: '/projects' },
    { label: 'Experience', to: '/experience' },
  ],

  aboutParagraphs: [
    "I am a Computer Engineering undergraduate at Isfahan University of Technology (Top 20% of my cohort), currently preparing for Master's programs in Artificial Intelligence and Software Engineering.",
    'My work sits at the intersection of computer vision, deep learning, and systems-level software engineering. I enjoy building efficient, real-time visual models while keeping the underlying architecture, performance, and reliability in view.',
    // TODO: Replace this placeholder with a short personal interest or hobby, or remove this line.
    'Outside of coursework and research, I enjoy [add a short personal interest or hobby here, or remove this paragraph].',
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

  // TODO: Add your B.Sc. thesis research, lab assistantships, or publications here.
  researchExperience: [
    {
      id: 'yolo-study-research',
      title: 'Comparative Study of Real-Time Object Detection (YOLOv1–v7)',
      affiliation: 'Independent Undergraduate Research · IUT',
      period: 'Apr 2026',
      summary:
        'Investigated the architectural evolution of single-stage object detectors from YOLOv1 through YOLOv7, evaluating speed-accuracy trade-offs for real-time visual inference.',
      highlights: [
        'Synthesized design changes across detection heads, backbone networks, feature pyramids, and training strategies.',
        'Built an empirical webcam inference pipeline in Python and OpenCV to observe real-time runtime behavior.',
      ],
      tags: ['Python', 'YOLOv1–v7', 'OpenCV', 'Google Colab'],
      projectSlug: 'yolo-comparative-study',
    },
  ],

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
      slug: 'yolo-comparative-study',
      title: 'Real-Time Object Detection: A Comparative Study of YOLO Architectures',
      date: 'Apr 2026',
      category: 'AI / Vision',
      featured: true,
      summary:
        'Comparative technical study evaluating the evolution and accuracy-speed trade-offs of YOLOv1 through YOLOv7 architectures for real-time object detection.',
      overview:
        'Single-stage object detectors have rapidly evolved to balance detection precision with low-latency inference. This study examines how successive YOLO generations (v1 through v7) addressed localization error, small-object recall, and throughput constraints, pairing literature analysis with practical webcam-based validation.',
      architectureOrApproach: [
        'Compared core design transitions across generations — grid-based regression, anchor boxes, multi-scale feature pyramids, and re-parameterization blocks.',
        'Organized experiments and comparative benchmarks in Google Colab notebooks for reproducible evaluation.',
        'Connected OpenCV video capture directly into inference loops to validate real-time frame processing outside static benchmark datasets.',
      ],
      keyHighlights: [
        'Analyzed architectural shifts across single-stage detectors from YOLOv1 to YOLOv7.',
        'Evaluated practical accuracy-latency trade-offs relevant to constrained real-time deployment.',
        'Implemented real-time webcam inference with OpenCV for empirical validation.',
      ],
      tags: ['Python', 'YOLOv1–v7', 'OpenCV', 'Google Colab'],
      links: {
        // TODO: Add your GitHub repo URL, e.g. 'https://github.com/Arshimo0/yolo-comparative-study'
        repo: undefined,
      },
    },
    {
      slug: 'riscv-simulator',
      title: 'RISC-V Microarchitecture Simulator',
      date: 'Jun 2025',
      category: 'Systems',
      featured: true,
      summary:
        'Engineered a 32-bit RISC-V (RV32IM) processor simulator featuring an interactive Qt UI for inspecting execution state cycle by cycle.',
      overview:
        'Understanding processor datapaths is far easier when registers, memory words, and pipeline stages are directly observable. This desktop simulator models a 32-bit RISC-V (RV32IM) architecture with an interactive Qt interface that lets users step through instructions and inspect architectural state at runtime.',
      architectureOrApproach: [
        'Separated simulation core logic (instruction decoding, ALU execution, register file, and byte-addressable memory) from the Qt presentation layer.',
        'Modeled a multi-cycle execution pipeline supporting RV32IM integer and multiplication/division operations.',
        'Built real-time state bindings in Qt so register updates and memory changes reflect immediately after each cycle.',
      ],
      keyHighlights: [
        'Implemented a 32-register file, byte-addressable memory model, and multi-cycle execution pipeline.',
        'Supported core RV32IM instructions for educational and debugging workflows.',
        'Built a real-time Qt desktop interface to visualize register updates and instruction flow.',
      ],
      tags: ['C++', 'Qt Framework', 'RV32IM', 'Computer Architecture'],
      links: {
        // TODO: Add your GitHub repo URL, e.g. 'https://github.com/Arshimo0/riscv-simulator'
        repo: undefined,
      },
    },
    {
      slug: 'hak-cloud',
      title: 'HAK Cloud: Autonomous AI Infrastructure Platform',
      date: 'Jan 2026',
      category: 'Architecture',
      featured: false,
      summary:
        'End-to-end systems specification and architectural design for an autonomous AI infrastructure platform focused on cost optimization.',
      overview:
        'AI workloads frequently suffer from underutilized GPU capacity and unpredictable infrastructure spend. HAK Cloud defines the requirements, workflows, and component architecture for an autonomous platform aimed at orchestrating and cost-optimizing cloud AI workloads.',
      architectureOrApproach: [
        'Captured functional and non-functional constraints in a structured Software Requirements Specification (SRS) and prioritized user stories.',
        'Modeled end-to-end system interactions using Use Case, Activity, and Component UML diagrams.',
        'Aligned architecture milestones with Agile iteration planning and DevOps operational practices.',
      ],
      keyHighlights: [
        'Authored SRS documentation, user stories, and Use Case, Activity, and Component UML diagrams.',
        'Structured delivery around Agile and DevOps practices for scalable infrastructure cost management.',
        'Designed clear component boundaries separating scheduling, monitoring, and billing optimization.',
      ],
      tags: ['System Architecture', 'UML', 'SRS', 'Agile / DevOps'],
      links: {
        // TODO: Add your GitHub repo URL or documentation link when available
        repo: undefined,
      },
    },
    {
      slug: 'enigma-xor-cipher',
      title: 'Enigma / XOR Cipher Web Tool',
      date: 'Sep 2025',
      category: 'Security',
      featured: false,
      summary:
        'Containerized full-stack web application implementing a custom symmetric XOR cipher for educational encryption and decryption workflows.',
      overview:
        'An educational cryptography web tool demonstrating symmetric encryption concepts through a custom XOR-based cipher pipeline, exposed via a lightweight web interface and packaged for deterministic local setup with Docker.',
      architectureOrApproach: [
        'Implemented the symmetric XOR cipher routine in Python inside a modular Flask backend.',
        'Built a straightforward request/response workflow for encoding and decoding inputs interactively.',
        'Containerized the entire application with Docker for repeatable execution across environments.',
      ],
      keyHighlights: [
        'Designed a Flask web backend and custom symmetric XOR cipher logic.',
        'Packaged the application with Docker for reproducible local deployment.',
        'Kept the interface focused on clear educational exploration of symmetric encryption.',
      ],
      tags: ['Python', 'Flask', 'Docker', 'Cryptography'],
      links: {
        // TODO: Add your GitHub repo URL, e.g. 'https://github.com/Arshimo0/enigma-xor-cipher'
        repo: undefined,
      },
    },
    /*
     * TODO: B.Sc. Thesis Template — uncomment and fill in once ready:
     * {
     *   slug: 'bsc-thesis',
     *   title: 'B.Sc. Thesis: [Your Thesis Title]',
     *   date: 'Expected May 2027',
     *   category: 'AI / Vision',
     *   featured: true,
     *   isThesis: true,
     *   summary:
     *     'Brief 1–2 sentence overview of the research problem, methodology, and expected contribution.',
     *   overview:
     *     'Expanded problem statement, motivation, and research context.',
     *   architectureOrApproach: [
     *     'Methodology, model architecture, or experimental pipeline step 1.',
     *     'Evaluation protocol, datasets, and baseline comparisons.',
     *   ],
     *   keyHighlights: [
     *     'Supervisor: Dr. [Advisor Name], Department of Electrical & Computer Engineering, IUT.',
     *     'Key methodology / dataset / evaluation metric.',
     *   ],
     *   tags: ['Python', 'PyTorch', 'Computer Vision'],
     *   links: {
     *     repo: 'https://github.com/Arshimo0/bsc-thesis',
     *     demo: undefined, // Paper, preprint, or slides URL
     *   },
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

  // TODO: Update English proficiency level and add official test score (e.g. IELTS/TOEFL) when available.
  languages: [
    {
      name: 'Persian',
      proficiency: 'Native',
    },
    {
      name: 'English',
      proficiency: 'Academic / Professional',
      note: 'Technical reading, writing, and academic coursework',
    },
  ],
};
