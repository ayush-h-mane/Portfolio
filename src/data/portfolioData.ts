import type {
  AboutPillar,
  CertificationItem,
  DisciplineDoor,
  EducationDetails,
  ExperienceItem,
  IdentityCapabilityGroup,
  JourneyMilestone,
  LeadershipRole,
  Project,
  SkillCategoryGroup,
  StoryTimelineMilestone,
} from '../types/portfolio';

export type {
  AboutPillar,
  CertificationItem,
  DisciplineDoor,
  EducationDetails,
  ExperienceItem,
  IdentityCapabilityGroup,
  JourneyMilestone,
  LeadershipRole,
  Project,
  SkillCategoryGroup,
  StoryTimelineMilestone,
};

export const getAssetUrl = (path: string | undefined): string => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.replace(/^\//, '');
  const baseUrl = import.meta.env.BASE_URL || '/';
  return baseUrl.endsWith('/') ? `${baseUrl}${cleanPath}` : `${baseUrl}/${cleanPath}`;
};

export const PERSONAL_INFO = {
  name: 'Ayush H Mane',
  displayName: 'AYUSH H MANE',
  logoEmblem: 'AHM',
  title: 'Software Engineer with AI Specialization',
  titleUpper: 'SOFTWARE ENGINEER WITH AI SPECIALIZATION',
  tagline: 'Building Intelligent Systems. Engineering Solutions That Matter.',
  positioning:
    'I am a technology-driven Software Engineer specializing in Full-Stack Development and Artificial Intelligence. I build scalable software applications, intelligent systems and digital products that transform practical ideas into real-world solutions.',
  intro:
    "I'm Ayush H Mane, a Software Engineer specializing in Full-Stack Development and Artificial Intelligence. I enjoy building scalable applications, developing intelligent systems and transforming ideas into practical digital products.",
  supportingLine: 'Bengaluru, Karnataka, India  ·  B.E. AI & ML  ·  Expected 2027',
  specializations: [
    'Full-Stack Development',
    'Backend Engineering',
    'Artificial Intelligence & Machine Learning',
    'Generative AI & LLM Integration',
    'Scalable Software Systems',
  ],
  location: 'Bengaluru, Karnataka, India',
  shortLocation: 'Bengaluru, India',
  leadershipTitle: 'Head — Acharya Kannada Vedike',
  careerGoal: 'Software Engineering, Full-Stack Development and AI/ML',
  email: 'ayushhmane@gmail.com',
  phone: '+91 9535174767',
  github: 'https://github.com/ayush-h-mane',
  linkedin: 'https://linkedin.com/in/ayush-h-mane',
  twitter: 'https://github.com/ayush-h-mane',
  instagram: 'https://www.instagram.com/ayush_h_mane/?hl=en',
  whatsapp: 'https://wa.me/919535174767',
  portfolioUrl: 'https://ayush-h-mane.github.io/Portfolio/',
  avatarImage: getAssetUrl('/ayush_mane_hero.png'),
  aboutWorkspaceImage: getAssetUrl('/workspace_modern.png'),
  cvUrl: getAssetUrl('/Ayush_H_Mane_Resume.pdf'),
  headlineName: 'Ayush H Mane',

  aboutBio: [
    'I am a Software Engineer specializing in Artificial Intelligence and Full-Stack Development, focused on building complete, maintainable software products and intelligent workflows that solve tangible problems.',
    'Currently pursuing a B.E. in Artificial Intelligence and Machine Learning at Acharya Institute of Technology (VTU, Class of 2027), my engineering practice spans frontend craft, backend APIs, relational data modeling, applied ML, and cloud deployment.',
    'From shipping the bilingual AKV Nuditaranga 2026 platform across Web and Android to designing multi-tenant healthcare infrastructure and multilingual NLP systems, I value ownership from architecture through execution.',
  ],

  aboutPillars: [
    {
      id: 'software-engineering',
      title: 'Software Engineering',
      description: 'Clean modular architectures, reliable APIs, and maintainable production code.',
      iconName: 'Terminal',
    },
    {
      id: 'artificial-intelligence',
      title: 'Artificial Intelligence',
      description: 'Applied ML classifiers, multilingual NLP transformers, OCR, and LLM workflows.',
      iconName: 'Brain',
    },
    {
      id: 'product-development',
      title: 'Product Development',
      description: 'End-to-end delivery from concept and database schema to web and Android launch.',
      iconName: 'Rocket',
    },
    {
      id: 'problem-solving',
      title: 'Problem Solving',
      description: 'Breaking complex operational and analytical bottlenecks into structured systems.',
      iconName: 'Compass',
    },
    {
      id: 'technical-leadership',
      title: 'Technical Leadership',
      description: 'Leading digital transformation and student teams at Acharya Kannada Vedike.',
      iconName: 'Users',
    },
  ] as AboutPillar[],

  education: {
    degree: 'B.E. Artificial Intelligence & Machine Learning',
    institution: 'Acharya Institute of Technology',
    university: 'Visvesvaraya Technological University (VTU)',
    period: '2023 – 2027',
    graduationYear: '2027',
    cgpa: '7.35',
    location: 'Bengaluru, Karnataka, India',
    focusAreas: [
      'Artificial Intelligence & Machine Learning',
      'Full-Stack Web & Mobile Software Engineering',
      'Backend Systems, REST APIs & Relational Databases',
      'Natural Language Processing & Large Language Models',
      'Cybersecurity & Applied Threat Classification',
    ],
    history: [
      {
        institution: 'Acharya Institute of Technology, Bengaluru',
        degree: 'B.E. Artificial Intelligence & Machine Learning',
        period: '2023 – 2027',
        grade: '7.35 CGPA',
        type: 'degree' as const,
        details: 'Visvesvaraya Technological University (VTU) — Specializing in AI/ML, Full-Stack Development, and Backend Engineering.',
      },
    ],
  } as EducationDetails,

  services: [
    {
      title: 'Full-Stack Web & Mobile Systems',
      description: 'Building scalable React, Next.js, FastAPI, and Capacitor platforms backed by PostgreSQL and Supabase.',
      icon: 'Code',
    },
    {
      title: 'Backend Engineering & APIs',
      description: 'Architecting structured FastAPI, SQLAlchemy, and Node.js backend services with role-based security.',
      icon: 'Layers',
    },
    {
      title: 'Applied AI & Machine Learning',
      description: 'Engineering Scikit-learn, PyTorch, TensorFlow, and OpenCV analytical solutions.',
      icon: 'Cpu',
    },
    {
      title: 'Generative AI & NLP Pipelines',
      description: 'Integrating LLMs, LangChain, Groq, DeBERTa, and OCR pipelines for real-world workflows.',
      icon: 'Sparkles',
    },
  ],
};

// =============================================================================
// SECTION 05 — INTERACTIVE DOOR WALL (4 ARCHITECTURAL DISCIPLINE PORTALS)
// =============================================================================

export const DISCIPLINE_DOORS: DisciplineDoor[] = [
  {
    id: 'software-engineering',
    doorNumber: '01',
    title: 'Software Engineering',
    plaqueLine1: 'SOFTWARE',
    plaqueLine2: 'ENGINEERING',
    description:
      'Building complete software products, scalable applications and reliable backend systems.',
    featuredWork: ['AKV Nuditaranga 2026', 'Multi-Clinic Management System'],
    projectIds: ['akv-nuditaranga-2026', 'ai-clinic-management-system'],
    galleryIntro:
      'Production-focused full-stack applications and multi-tenant backend architectures engineered for real operational workflows.',
    finish: 'navy',
    leafPattern: 'fluted',
  },
  {
    id: 'artificial-intelligence',
    doorNumber: '02',
    title: 'Artificial Intelligence',
    plaqueLine1: 'ARTIFICIAL',
    plaqueLine2: 'INTELLIGENCE',
    description:
      'Developing intelligent applications through machine learning, NLP and modern AI technologies.',
    featuredWork: ['SentinelMind AI v2.0', 'AI-Powered Financial Report Analysis'],
    projectIds: ['sentinelmind-ai-v2', 'ai-financial-report-analysis'],
    galleryIntro:
      'Multilingual transformer systems, OCR document processing, and structured LLM pipelines engineered for real-world analysis.',
    finish: 'charcoal',
    leafPattern: 'paneled',
  },
  {
    id: 'cybersecurity-data',
    doorNumber: '03',
    title: 'Cybersecurity & Data Intelligence',
    plaqueLine1: 'CYBERSECURITY',
    plaqueLine2: '& DATA INTEL',
    description:
      'Exploring intelligent security systems, network analysis and machine-learning-based threat detection.',
    featuredWork: [
      'Cyber Threat Detection Using Machine Learning',
      'ML-Enhanced Suspicious URL Detection',
    ],
    projectIds: ['cyber-threat-detection-ml', 'suspicious-url-detection-ml'],
    galleryIntro:
      'Applied machine learning classifiers for network intrusion analysis and malicious URL inspection built on structured security data.',
    finish: 'pine',
    leafPattern: 'fluted',
  },
  {
    id: 'digital-products',
    doorNumber: '04',
    title: 'Digital Products & Platforms',
    plaqueLine1: 'DIGITAL',
    plaqueLine2: 'PLATFORMS',
    description:
      'Engineering useful digital experiences for real-world users and institutional operations.',
    featuredWork: ['AKV Web & Android Platform', 'Multi-Clinic Management System'],
    projectIds: ['akv-nuditaranga-2026', 'ai-clinic-management-system'],
    galleryIntro:
      'Bilingual institutional operations and multi-clinic platforms designed for clarity, accessibility, and affordable mobile devices.',
    finish: 'umber',
    leafPattern: 'paneled',
  },
];

// =============================================================================
// SECTION 06 — INTERACTIVE ENGINEERING IDENTITY CARD CAPABILITIES (NO RATINGS)
// =============================================================================

export const IDENTITY_CARD_CAPABILITIES: IdentityCapabilityGroup[] = [
  {
    label: 'Programming',
    items: ['Python', 'JavaScript', 'C', 'C++', 'SQL'],
  },
  {
    label: 'Frontend',
    items: ['React.js', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    items: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    label: 'Artificial Intelligence',
    items: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'NLP', 'LLMs'],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB'],
  },
  {
    label: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Cursor'],
  },
];

// =============================================================================
// SECTION 07 — MY STORY CHRONOLOGICAL TIMELINE (NO FABRICATED DATES)
// =============================================================================

export const STORY_TIMELINE: StoryTimelineMilestone[] = [
  {
    id: 'story-leadership',
    index: '01',
    displayEra: 'AKV',
    category: 'Leadership',
    role: 'Head of Acharya Kannada Vedike',
    organization: 'Acharya Institute of Technology',
    durationOrPeriod: 'Institutional Leadership',
    highlightNote: 'Technical & Organizational Ownership',
    summary:
      'Leading technical initiatives, digital transformation, and large-scale cultural operations across Acharya Institute of Technology.',
    bullets: [
      'Technical and organizational leadership across student teams and institutional stakeholders.',
      'Spearheaded architecture, development, and deployment of the AKV Nuditaranga 2026 platform.',
      'Coordinated student volunteers, attendance workflows, and Karnataka Rajyotsava programs.',
    ],
  },
  {
    id: 'story-freelance',
    index: '02',
    displayEra: 'BUILD',
    category: 'Freelance Software Development',
    role: 'Independent Software Engineer',
    organization: 'Independent Project Work',
    durationOrPeriod: 'Ongoing · Independent',
    highlightNote: 'Full-Stack Delivery',
    summary:
      'End-to-end engineering of practical web applications from architecture and API integration to debugging and production launch.',
    bullets: [
      'Full-stack application development spanning responsive UI and structured backend services.',
      'Frontend and backend implementation with relational databases and API integrations.',
      'Hands-on debugging, release verification, and cloud deployment workflows.',
    ],
  },
  {
    id: 'story-glowlogics',
    index: '03',
    displayEra: '3 MOS',
    category: 'Artificial Intelligence Internship',
    role: 'Artificial Intelligence Intern',
    organization: 'Glow Logics Solutions',
    durationOrPeriod: 'Three-month internship & training',
    highlightNote: 'Applied AI Fundamentals',
    summary:
      'Intensive three-month internship and technical training program grounded in practical Artificial Intelligence concepts and exercises.',
    bullets: [
      'Artificial Intelligence fundamentals and applied machine learning problem framing.',
      'Hands-on technical learning through guided implementation exercises.',
      'Practical AI exposure bridging classroom theory and real software workflows.',
    ],
  },
  {
    id: 'story-education',
    index: '04',
    displayEra: '2023–27',
    category: 'Education',
    role: 'B.E. Artificial Intelligence & Machine Learning',
    organization: 'Acharya Institute of Technology · Visvesvaraya Technological University (VTU)',
    durationOrPeriod: '2023 – 2027 · CGPA: 7.35',
    highlightNote: 'Undergraduate Foundation',
    summary:
      'Formal engineering degree in Artificial Intelligence and Machine Learning paired with continuous full-stack product building.',
    bullets: [
      'Visvesvaraya Technological University (VTU) curriculum in AI, ML, algorithms, and systems.',
      'Maintaining a 7.35 CGPA while shipping deployed institutional software and AI research builds.',
      'Expected graduation: 2027 — Bengaluru, Karnataka, India.',
    ],
  },
];

// =============================================================================
// SECTIONS 08 & 09 — DEDICATED ENGINEERING CASE STUDIES (EXACT 01 -> 06 ORDER)
// =============================================================================

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'akv-nuditaranga-2026',
    index: '01',
    title: 'AKV Nuditaranga 2026',
    subtitle: 'Bilingual Cultural Festival Management Platform — Web & Android',
    categoryLabel: 'Full-Stack Development | Web & Android',
    filterCategories: ['Full-Stack'],
    disciplines: ['software-engineering', 'digital-products'],
    status: 'DEPLOYED',
    description:
      'Designed, developed and deployed a bilingual cultural festival management platform for Acharya Kannada Vedike. The platform digitizes event registration, volunteer coordination, attendance management and administrative operations.',
    problemStatement:
      'Large campus cultural festivals rely heavily on manual spreadsheets, fragmented registration forms, and uncoordinated volunteer check-ins across multilingual student audiences.',
    solution:
      'Engineered a unified bilingual (English & Kannada) web and Android operations platform backed by FastAPI, SQLAlchemy, and Supabase PostgreSQL—streamlining solo/team registrations, QR-based passes, volunteer ID cards, role-based admin dashboards, and automated attendance reports.',
    contribution:
      'Led full-stack architecture, bilingual UI/UX engineering, backend API and database schema design, QR/ID card generation workflows, Capacitor Android packaging, and Vercel deployment end-to-end.',
    technologies: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'FastAPI',
      'SQLAlchemy',
      'Supabase PostgreSQL',
      'Capacitor',
      'Vercel',
    ],
    keyFeatures: [
      'Bilingual English and Kannada interface',
      'Event registration with solo and team registration flows',
      'Role-based administrator access & operational dashboards',
      'Volunteer attendance management & automated attendance reports',
      'QR-based event passes & digital volunteer ID cards',
      'Cross-platform Android application support via Capacitor',
    ],
    architectureDetails:
      'React 19 + Vite + Tailwind CSS (Web & Capacitor Android) → FastAPI & SQLAlchemy API Layer → Supabase PostgreSQL → Vercel',
    githubUrl: 'https://github.com/ayush-h-mane/akv-nuditaranga-2026',
    liveUrl: 'https://akv.acharyahabba.com',
    featured: true,
    flagship: true,
    image: getAssetUrl('/akv/akv-platform-home.jpg'),
    visualKey: 'akv-nuditaranga',
  },
  {
    id: 'ai-clinic-management-system',
    index: '02',
    title: 'Multi-Clinic Management System',
    subtitle: 'Centralized Multi-Tenant Healthcare Operations Architecture',
    categoryLabel: 'Software Engineering | Healthcare Technology',
    filterCategories: ['Full-Stack'],
    disciplines: ['software-engineering', 'digital-products'],
    status: 'IN DEVELOPMENT',
    statusNote:
      'Currently in active development — core architectural objectives and recommended stack are outlined below; unfinished features are not claimed as complete.',
    description:
      'Developing a multi-clinic management platform designed to support multiple independent healthcare facilities through centralized software while maintaining separate clinic data, role-based staff permissions, patient management and operational audit trails.',
    problemStatement:
      'Independent clinics rely on fragmented paper ledgers or siloed desktop tools that lack strict tenant isolation, role-based staff accountability, audit visibility, and usable interfaces on inexpensive smartphones.',
    solution:
      'Designing a centralized multi-tenant platform targeting up to 50 independent clinics with strict per-clinic data isolation, role-scoped permissions, structured patient & appointment workflows, and auditable operational logs.',
    contribution:
      'Architecting the multi-tenant relational schema, role-based access control boundaries, audit trail structure, low-bandwidth mobile UI views, and FastAPI service contracts.',
    technologies: ['React / Next.js', 'FastAPI', 'PostgreSQL', 'Supabase'],
    technologiesLabel: 'Recommended Technology Stack',
    keyObjectives: [
      'Multi-tenant architecture designed for 50 independent clinics',
      'Strict separate data management per clinic',
      'Role-based staff permissions (admins, doctors, receptionists, staff)',
      'Patient management and appointment scheduling workflows',
      'Comprehensive operational audit trails',
      'Responsive design optimized for inexpensive smartphones',
      'Secure and scalable backend architecture',
    ],
    architectureDetails:
      'Mobile-First Client (React / Next.js) → FastAPI Services & Role-Scoped Guard Layer → Clinic-Isolated PostgreSQL / Supabase Store + Audit Trail',
    featured: true,
    visualKey: 'clinic-management',
  },
  {
    id: 'sentinelmind-ai-v2',
    index: '03',
    title: 'SentinelMind AI v2.0',
    subtitle: 'Multilingual, Sarcasm-Aware Harmful-Content Detection Framework',
    categoryLabel: 'AI | NLP | Content Intelligence',
    filterCategories: ['AI & ML', 'GenAI & NLP'],
    disciplines: ['artificial-intelligence'],
    status: 'PROJECT',
    description:
      'Developed a multilingual, sarcasm-aware harmful-content detection framework combining hybrid DeBERTa models, rule-based NLP, emotion detection, OCR and document processing.',
    problemStatement:
      'Conventional keyword filters miss sarcasm, code-mixed South Asian scripts, and harmful content embedded inside uploaded images or PDF documents.',
    solution:
      'Built a fusion-based classification pipeline uniting hybrid DeBERTa transformer representations, rule-based NLP cues, emotion detection, Tesseract OCR, and PyMuPDF document extraction behind a unified FastAPI service.',
    contribution:
      'Implemented multi-modal text, image, and PDF ingestion, integrated hybrid DeBERTa sarcasm-aware toxicity and emotion analysis with rule-based heuristics, and exposed the fusion engine via FastAPI.',
    languages: ['English', 'Kannada', 'Tamil', 'Hindi', 'Kanglish', 'Tanglish', 'Hinglish'],
    technologies: ['Python', 'FastAPI', 'DeBERTa', 'NLP', 'Tesseract OCR', 'PyMuPDF'],
    keyFeatures: [
      'Multilingual content processing across 7 languages & code-mixed scripts',
      'Text, image (Tesseract OCR), and PDF (PyMuPDF) processing pipelines',
      'Sarcasm-aware toxicity classification using hybrid DeBERTa models',
      'Transformer-based emotion detection paired with rule-based NLP',
      'Unified fusion-based classification engine served through FastAPI',
    ],
    architectureDetails:
      'Text / Image / PDF → Tesseract OCR & PyMuPDF → Hybrid DeBERTa + Rule-Based NLP + Emotion Detection → Fusion Classifier → FastAPI',
    githubUrl:
      'https://github.com/ayush-h-mane/Multilingual-Sarcasm-Aware-Toxicity-Detection-Using-Hybrid-DeBERTa-Models',
    featured: true,
    image: getAssetUrl('/deberta_cover.png'),
    visualKey: 'sentinelmind',
  },
  {
    id: 'cyber-threat-detection-ml',
    index: '04',
    title: 'Cyber Threat Detection Using Machine Learning',
    subtitle: 'Network Intrusion & Anomaly Classification Engine',
    categoryLabel: 'AI/ML | Cybersecurity',
    filterCategories: ['AI & ML', 'Cybersecurity'],
    disciplines: ['cybersecurity-data'],
    status: 'PROJECT',
    description:
      'Developed a machine-learning-based network intrusion detection solution to identify suspicious network traffic and abnormal patterns for cybersecurity analysis.',
    problemStatement:
      'Static rule-based firewalls struggle to surface subtle anomalies and unfamiliar intrusion signatures hidden across complex network traffic features.',
    solution:
      'Built a supervised machine learning preprocessing and classification pipeline with Pandas, NumPy, and Scikit-learn to distinguish anomalous traffic from baseline behavior.',
    contribution:
      'Engineered dataset preprocessing, feature preparation, Scikit-learn classifier training, and reproducible evaluation workflows for cybersecurity threat analysis.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    keyFeatures: [
      'Structured preprocessing and feature transformation for network traffic data',
      'Supervised machine learning models flagging abnormal intrusion patterns',
      'Reproducible evaluation workflow built on Python and Scikit-learn',
    ],
    architectureDetails:
      'Network Traffic Dataset → Pandas & NumPy Feature Engineering → Scikit-learn Classifier → Intrusion & Anomaly Output',
    githubUrl: 'https://github.com/ayush-h-mane/Cyber-Threat-Detection-Using-Machine-Learning',
    featured: true,
    image: getAssetUrl('/cyber_cover.png'),
    visualKey: 'cyber-threat',
  },
  {
    id: 'suspicious-url-detection-ml',
    index: '05',
    title: 'ML-Enhanced Suspicious URL Detection',
    subtitle: 'Interactive Malicious & Fraudulent URL Analyzer',
    categoryLabel: 'Machine Learning | Cybersecurity',
    filterCategories: ['AI & ML', 'Cybersecurity'],
    disciplines: ['cybersecurity-data'],
    status: 'PROJECT',
    description:
      'Developed an interactive malicious URL detection application using machine learning techniques to identify suspicious and potentially fraudulent websites.',
    problemStatement:
      'Phishing and deceptive web links mask malicious intent through subtle lexical and structural URL patterns that are difficult to catch manually.',
    solution:
      'Trained Scikit-learn classifiers on structured URL features and packaged the inference flow into an accessible Streamlit web application for rapid link inspection.',
    contribution:
      'Handled dataset preparation, lexical URL feature extraction, Scikit-learn model training, and the interactive Streamlit interface.',
    technologies: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'NumPy'],
    keyFeatures: [
      'Lexical and structural URL feature extraction using Pandas & NumPy',
      'Scikit-learn classification flagging suspicious and fraudulent URLs',
      'Interactive Streamlit interface for instant user-facing URL checks',
    ],
    architectureDetails:
      'Streamlit Web Interface → URL Feature Extraction (Pandas / NumPy) → Scikit-learn Classifier → Threat Assessment',
    githubUrl:
      'https://github.com/ayush-h-mane/ML-Enhanced-Suspicious-URL-Detection-for-Cybersecurity',
    featured: true,
    visualKey: 'suspicious-url',
  },
  {
    id: 'ai-financial-report-analysis',
    index: '06',
    title: 'AI-Powered Financial Report Analysis',
    subtitle: 'Structured Large Language Model Insight Workflow',
    categoryLabel: 'Generative AI | Financial Analytics',
    filterCategories: ['AI & ML', 'GenAI & NLP'],
    disciplines: ['artificial-intelligence'],
    status: 'PROJECT',
    description:
      'Developed an AI-powered financial analysis solution that processes financial information and generates contextual insights through Large Language Model integration.',
    problemStatement:
      'Dense financial filings require time-intensive manual synthesis to extract structured key points and contextual insights.',
    solution:
      'Orchestrated a Python Generative AI pipeline using LangChain and Groq LLM inference to process financial information into structured analytical outputs.',
    contribution:
      'Designed the LangChain prompting and orchestration chains, integrated Groq LLM inference, and structured the insight synthesis workflow.',
    technologies: ['Python', 'Groq LLM', 'LangChain'],
    keyFeatures: [
      'Structured prompt chaining and orchestration using LangChain',
      'Fast LLM contextual synthesis powered by Groq LLM',
      'Modular Python processing pipeline for financial report analysis',
    ],
    architectureDetails:
      'Financial Information → Python Pre-Processing → LangChain Orchestration → Groq LLM → Contextual Analytical Insights',
    featured: true,
    visualKey: 'financial-ai',
  },
];

// =============================================================================
// SECTION 10 — LEADERSHIP PROFILE (ACHARYA KANNADA VEDIKE)
// =============================================================================

export const LEADERSHIP_PROFILE: LeadershipRole = {
  position: 'Head of Acharya Kannada Vedike',
  displayTitle: 'HEAD — ACHARYA KANNADA VEDIKE',
  institution: 'Acharya Institute of Technology',
  description:
    'Leading technical and organizational initiatives at Acharya Kannada Vedike, contributing to institutional activities, cultural programs, student engagement and digital transformation.',
  contributions: [
    'Head of Acharya Kannada Vedike at Acharya Institute of Technology.',
    'Technical and organizational coordination across student committees and faculty advisors.',
    'Spearheaded the development and deployment of the AKV Nuditaranga 2026 platform.',
    'Volunteer coordination, registration operations, and administrative execution.',
    'Karnataka Rajyotsava and institutional cultural event initiatives.',
  ],
  activities: [
    {
      id: 'act-akv-member',
      index: '01',
      period: 'Since 2023',
      title: 'Active Member — Acharya Kannada Vedike',
      organization: 'Acharya Institute of Technology',
      description:
        'Active member of Acharya Kannada Vedike since 2023, consistently contributing to campus cultural programs, language heritage events, and community initiatives.',
      icon: 'users',
    },
    {
      id: 'act-theatre-artist',
      index: '02',
      period: '2024 – 2026',
      title: 'Theatre Artist — State & National Competitions',
      organization: 'Stage & Performing Arts',
      description:
        'Performed as a theatre artist from 2024 to 2026, representing the institution and participating in both State and National level competitions.',
      icon: 'theater',
    },
    {
      id: 'act-shristi-2025',
      index: '03',
      period: '2025',
      title: 'Student Coordinator — Shristi Innovation Exchange',
      organization: 'Yuvaka Sangha · Acharya Institute of Technology',
      description:
        'Served as Student Coordinator for the Shristi Innovation Exchange held by Yuvaka Sangha at Acharya Institute of Technology in 2025.',
      icon: 'coordinator',
    },
    {
      id: 'act-event-management',
      index: '04',
      period: 'College Fests & Operations',
      title: 'Active Fest Volunteer & Event Management',
      organization: 'Campus Cultural & Technical Fests',
      description:
        'Active volunteer across numerous college fests with proven eligibility and hands-on experience in planning, coordinating, and managing institutional events.',
      icon: 'events',
    },
  ],
  gallery: [
    {
      id: 'akv-emblem',
      title: 'Acharya Kannada Vedike Emblem',
      caption: 'Official institutional emblem representing student cultural leadership at Acharya.',
      tag: 'Institutional Identity',
      image: getAssetUrl('/akv/akv-logo.webp'),
    },
  ],
};

// =============================================================================
// SECTION 11 — INTERACTIVE MULTI-STEP ENQUIRY OPTIONS
// =============================================================================

export const ENQUIRY_REASONS = [
  { id: 'swe-role', label: 'Software Engineering opportunity', tag: 'Full-Stack / Backend' },
  { id: 'aiml-role', label: 'AI/ML opportunity', tag: 'Applied AI / GenAI' },
  { id: 'freelance', label: 'Freelance project', tag: 'Product Build' },
  { id: 'collab', label: 'Technical collaboration', tag: 'Open Engineering' },
  { id: 'project-discussion', label: 'Project discussion', tag: 'Architecture / Demo' },
  { id: 'general', label: 'General enquiry', tag: 'Connect' },
] as const;

export const ENQUIRY_TOPICS = [
  'Project details',
  'Job opportunity',
  'Technology requirements',
  'Collaboration',
] as const;

// =============================================================================
// EXPERIENCE, SKILLS & VERIFIED CERTIFICATES (SHARED ACROSS APP & CLI/AI)
// =============================================================================

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-glow-logics',
    index: '01',
    role: 'Artificial Intelligence Intern',
    company: 'Glow Logics Solutions',
    period: 'Three-month internship',
    type: 'Internship',
    description:
      'Completed a three-month Artificial Intelligence internship and training program focused on practical AI concepts, tools, and hands-on technical implementation.',
    bullets: [
      'Completed a three-month Artificial Intelligence internship and training program.',
      'Gained practical exposure to AI concepts, tools and implementation.',
      'Developed technical knowledge through hands-on learning and practical exercises.',
    ],
  },
  {
    id: 'exp-freelance',
    index: '02',
    role: 'Freelance Software Development',
    company: 'Independent Software Engineering',
    period: 'Independent Projects',
    type: 'Independent',
    description:
      'Worked on independent software development projects spanning full-stack implementation, integrations, debugging, and deployment.',
    bullets: [
      'Full-stack application development across frontend and backend stacks.',
      'Software integrations, API workflows, and relational database modeling.',
      'Project debugging, quality verification, and production deployment.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: 'programming-languages',
    index: '01',
    title: 'Programming Languages',
    summary: 'Core languages used across backend services, ML modeling, and systems fundamentals.',
    domain: 'Core Engineering',
    iconName: 'Code2',
    skills: [
      { name: 'Python', badge: 'Py' },
      { name: 'JavaScript', badge: 'JS' },
      { name: 'SQL', badge: 'SQL' },
      { name: 'C', badge: 'C' },
      { name: 'C++', badge: 'C++' },
    ],
  },
  {
    id: 'frontend-development',
    index: '02',
    title: 'Frontend Development',
    summary: 'Responsive editorial web interfaces, interactive motion, and component-driven UI.',
    domain: 'Core Engineering',
    iconName: 'Layout',
    skills: [
      { name: 'React.js', badge: 'Re' },
      { name: 'Next.js', badge: 'Nx' },
      { name: 'HTML5', badge: 'H5' },
      { name: 'CSS3', badge: 'C3' },
      { name: 'Tailwind CSS', badge: 'TW' },
      { name: 'Bootstrap', badge: 'BS' },
    ],
  },
  {
    id: 'backend-development',
    index: '03',
    title: 'Backend Development',
    summary: 'RESTful backend architecture, service APIs, authentication, and data orchestration.',
    domain: 'Core Engineering',
    iconName: 'Server',
    skills: [
      { name: 'FastAPI', badge: 'FA' },
      { name: 'Node.js', badge: 'Nd' },
      { name: 'Express.js', badge: 'Ex' },
      { name: 'REST API Development', badge: 'API' },
    ],
  },
  {
    id: 'mobile-development',
    index: '04',
    title: 'Mobile Development',
    summary: 'Cross-platform mobile packaging bringing modern web applications cleanly to Android.',
    domain: 'Core Engineering',
    iconName: 'Smartphone',
    skills: [
      { name: 'Ionic', badge: 'Io' },
      { name: 'Capacitor', badge: 'Cap' },
    ],
  },
  {
    id: 'ai-ml',
    index: '05',
    title: 'Artificial Intelligence and Machine Learning',
    summary: 'Supervised learning, neural models, computer vision, and structured data analysis.',
    domain: 'AI & Data',
    iconName: 'Brain',
    skills: [
      { name: 'TensorFlow', badge: 'TF' },
      { name: 'PyTorch', badge: 'PT' },
      { name: 'Scikit-learn', badge: 'SK' },
      { name: 'OpenCV', badge: 'CV' },
      { name: 'Pandas', badge: 'Pd' },
      { name: 'NumPy', badge: 'Np' },
    ],
  },
  {
    id: 'genai-nlp',
    index: '06',
    title: 'Generative AI and NLP',
    summary: 'LLM orchestration, fast inference pipelines, multilingual NLP, and structured prompting.',
    domain: 'AI & Data',
    iconName: 'Sparkles',
    skills: [
      { name: 'Large Language Models', badge: 'LLM' },
      { name: 'LangChain', badge: 'LC' },
      { name: 'Groq', badge: 'Gq' },
      { name: 'Natural Language Processing', badge: 'NLP' },
      { name: 'Prompt Engineering', badge: 'PE' },
    ],
  },
  {
    id: 'databases',
    index: '07',
    title: 'Databases',
    summary: 'Relational schema design, managed cloud Postgres, and document storage.',
    domain: 'AI & Data',
    iconName: 'Database',
    skills: [
      { name: 'PostgreSQL', badge: 'PG' },
      { name: 'Supabase', badge: 'SB' },
      { name: 'MySQL', badge: 'My' },
      { name: 'MongoDB', badge: 'Mg' },
    ],
  },
  {
    id: 'cloud-deployment',
    index: '08',
    title: 'Cloud and Deployment',
    summary: 'Production web deployments, CI workflows, and static/serverless hosting.',
    domain: 'Platforms & Tools',
    iconName: 'Cloud',
    skills: [
      { name: 'Vercel', badge: 'Vc' },
      { name: 'GitHub Pages', badge: 'GH' },
    ],
  },
  {
    id: 'developer-tools',
    index: '09',
    title: 'Developer Tools',
    summary: 'Version control, API verification, and modern AI-assisted software workflows.',
    domain: 'Platforms & Tools',
    iconName: 'Wrench',
    skills: [
      { name: 'Git', badge: 'Git' },
      { name: 'GitHub', badge: 'GH' },
      { name: 'VS Code', badge: 'VS' },
      { name: 'Postman', badge: 'PM' },
      { name: 'Cursor', badge: 'Cr' },
    ],
  },
  {
    id: 'other-technologies',
    index: '10',
    title: 'Other Technologies',
    summary: 'Interactive graphics, OCR document intelligence, and payment integration.',
    domain: 'Platforms & Tools',
    iconName: 'Boxes',
    skills: [
      { name: 'Three.js', badge: '3D' },
      { name: 'Phaser.js', badge: 'Ph' },
      { name: 'Tesseract OCR', badge: 'OCR' },
      { name: 'PyMuPDF', badge: 'PDF' },
      { name: 'Razorpay', badge: 'Rz' },
    ],
  },
];

export const REAL_CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Artificial Intelligence Course and Internship Completion Certificate',
    issuer: 'Glow Logics Solutions',
    duration: 'Three-month program',
    icon: 'Award',
    featured: true,
    category: 'AI & ML',
    skillsCovered: ['Artificial Intelligence', 'Applied ML', 'Hands-on Implementation'],
  },
  {
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft & LinkedIn Learning',
    icon: 'Sparkles',
    fileUrl: getAssetUrl(
      '/certificates/Linkedin Learning/CertificateOfCompletion_Career Essentials in Generative AI by Microsoft and LinkedIn.pdf'
    ),
    category: 'AI & ML',
    skillsCovered: ['Generative AI', 'LLMs'],
  },
  {
    title: 'Anaconda Python for Data Science Professional Certificate',
    issuer: 'Anaconda & LinkedIn Learning',
    icon: 'Code',
    fileUrl: getAssetUrl(
      '/certificates/Linkedin Learning/CertificateOfCompletion_Anaconda Python for Data Science Professional Certificate.pdf'
    ),
    category: 'AI & ML',
    skillsCovered: ['Python', 'Data Science'],
  },
  {
    title: 'Data Engineering Foundations Professional Certificate',
    issuer: 'Astronomer & LinkedIn Learning',
    icon: 'Layers',
    fileUrl: getAssetUrl(
      '/certificates/Linkedin Learning/CertificateOfCompletion_Data Engineering Foundations Professional Certificate by Astronomer.pdf'
    ),
    category: 'Data & Systems',
    skillsCovered: ['Data Engineering', 'Pipelines'],
  },
  {
    title: 'Python for Everybody Specialization',
    issuer: 'University of Michigan / Coursera',
    icon: 'Code',
    fileUrl: getAssetUrl('/certificates/Coursera/Python for everybody-Coursera cerificate.jpeg'),
    category: 'AI & ML',
    skillsCovered: ['Python', 'SQL'],
  },
  {
    title: 'Programming for Everybody (Getting Started with Python)',
    issuer: 'University of Michigan / Coursera',
    icon: 'Code',
    fileUrl: getAssetUrl('/certificates/Coursera/Python coursera certificate.jpeg'),
    category: 'AI & ML',
    skillsCovered: ['Python'],
  },
  {
    title: 'Introduction to Data Warehouses',
    issuer: 'LinkedIn Learning',
    icon: 'Layers',
    fileUrl: getAssetUrl(
      '/certificates/Linkedin Learning/CertificateOfCompletion_Introduction to Data Warehouses.pdf'
    ),
    category: 'Data & Systems',
    skillsCovered: ['Data Warehousing'],
  },
  {
    title: 'Learning Data Governance',
    issuer: 'LinkedIn Learning',
    icon: 'Award',
    fileUrl: getAssetUrl(
      '/certificates/Linkedin Learning/CertificateOfCompletion_Learning Data Governance.pdf'
    ),
    category: 'Data & Systems',
    skillsCovered: ['Data Governance'],
  },
  {
    title: 'Learning Virtualization',
    issuer: 'LinkedIn Learning',
    icon: 'Layers',
    fileUrl: getAssetUrl(
      '/certificates/Linkedin Learning/CertificateOfCompletion_Learning Virtualization.pdf'
    ),
    category: 'Data & Systems',
    skillsCovered: ['Virtualization'],
  },
  {
    title: 'Networking and Administration Fundamentals',
    issuer: 'LinkedIn Learning',
    icon: 'Layers',
    fileUrl: getAssetUrl(
      '/certificates/Linkedin Learning/CertificateOfCompletion_Networking and Administration Fundamentals.pdf'
    ),
    category: 'Data & Systems',
    skillsCovered: ['Networking'],
  },
  {
    title: 'Introduction to Project Management',
    issuer: 'Coursera',
    icon: 'Award',
    fileUrl: getAssetUrl('/certificates/Coursera/Introduction to Project Management-Coursera certificate.jpeg'),
    category: 'Professional',
    skillsCovered: ['Project Planning'],
  },
  {
    title: 'English for Career Development',
    issuer: 'University of Pennsylvania / Coursera',
    icon: 'Sparkles',
    fileUrl: getAssetUrl('/certificates/Coursera/English For Career Development-Coursera cetificate.jpeg'),
    category: 'Professional',
    skillsCovered: ['Communication'],
  },
];

// Compatibility exports for auxiliary files
export const PROJECTS = FEATURED_PROJECTS;
export const CERTIFICATIONS = REAL_CERTIFICATIONS;

export const MY_JOURNEY: JourneyMilestone[] = STORY_TIMELINE.map((m) => ({
  year: m.displayEra,
  description: `${m.role} (${m.organization}) — ${m.summary}`,
}));

export const SKILL_CATEGORIES_PROGRESS = SKILL_CATEGORIES.map((cat) => ({
  title: cat.title,
  skills: cat.skills.map((s) => ({ name: s.name, percentage: 100 })),
}));

export const SOCIAL_LINKS = [
  { name: 'GitHub', url: PERSONAL_INFO.github },
  { name: 'LinkedIn', url: PERSONAL_INFO.linkedin },
  { name: 'Email', url: `mailto:${PERSONAL_INFO.email}` },
];

export const STATS = [
  { label: 'B.E. AIML CGPA', value: PERSONAL_INFO.education.cgpa },
  { label: 'Featured Builds', value: `${FEATURED_PROJECTS.length}` },
  { label: 'Disciplines', value: `${DISCIPLINE_DOORS.length}` },
  { label: 'Leadership', value: 'Head · AKV' },
];

export const ENGINEERING_PROCESS = [
  { step: '01', title: 'Discovery', description: 'Define operational bottlenecks and technical boundaries.' },
  { step: '02', title: 'Architecture', description: 'Design relational schemas, APIs, and ML workflows.' },
  { step: '03', title: 'Build', description: 'Develop modular frontend, backend, and AI components.' },
  { step: '04', title: 'Deploy', description: 'Verify quality, release to production, and maintain cleanly.' },
];

export const KEY_ACHIEVEMENTS = LEADERSHIP_PROFILE.contributions.map((text, idx) => ({
  id: `ach-${idx}`,
  title: text,
  category: 'Leadership & Execution',
  description: text,
}));

export const REAL_HONORS_ACHIEVEMENTS = [
  {
    title: LEADERSHIP_PROFILE.displayTitle,
    organization: LEADERSHIP_PROFILE.institution,
    year: 'Ongoing',
    category: 'Leadership',
    description: LEADERSHIP_PROFILE.description,
  },
];

export const LEADERSHIP_ACTIVITIES = [
  {
    role: LEADERSHIP_PROFILE.position,
    organization: LEADERSHIP_PROFILE.institution,
    achievement: LEADERSHIP_PROFILE.description,
  },
];

export const SKILL_GROUPS = SKILL_CATEGORIES.map((cat) => ({
  category: cat.title,
  skills: cat.skills.map((s) => ({
    name: s.name,
    iconKey: s.name.toLowerCase().replace(/[^a-z0-9]/g, ''),
  })),
}));

export const JOURNEY_MILESTONES = MY_JOURNEY;

export const TECH_STRIP_SKILLS = IDENTITY_CARD_CAPABILITIES.flatMap((g) =>
  g.items.map((name) => ({
    name,
    iconKey: name.toLowerCase().replace(/[^a-z0-9]/g, ''),
  }))
);
