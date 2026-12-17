export interface MetricItem {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  accent: 'cyan' | 'violet' | 'emerald' | 'amber';
}

export type SkillCategory =
  | 'Backend Development'
  | 'Frontend Development'
  | 'Applied AI & Agentic AI'
  | 'Python & AI Services'
  | 'Databases & Security'
  | 'Payments & Tools';

export interface SkillNode {
  name: string;
  category: SkillCategory;
  level: number;
  highlight?: boolean;
  note?: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  accent: 'cyan' | 'violet' | 'emerald' | 'amber';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectFeatureGroup {
  title: string;
  description?: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  subtitle: string;
  company: string;
  period: string;
  category: 'Education ERP & AI' | 'Multi-Tenant SaaS' | 'Healthcare Cloud' | 'Pharmacy POS';
  accent: 'cyan' | 'violet' | 'emerald';
  impactMetric: string;
  description: string;
  highlights: string[];
  featureGroups?: ProjectFeatureGroup[];
  achievements?: string[];
  stack: string[];
  architectureNodes: string[];
}

export interface AIPipelineSpec {
  id: 'tutor-ai' | 'nl2sql' | 'rag-chatbot';
  name: string;
  tagline: string;
  badge: string;
  protocol: string;
  scopeMetric: string;
  nodes: {
    id: string;
    label: string;
    role: string;
    color: string;
    position: [number, number, number];
    capabilities: string[];
  }[];
  edges: [number, number][];
  samplePrompts: {
    prompt: string;
    trace: { step: string; detail: string; status: 'done' | 'verified' }[];
    output: string;
  }[];
}

export const PROFILE = {
  name: 'Gunal G',
  displayName: 'GUNAL G',
  title: 'Java Full Stack Developer | Applied AI & LLM Applications',
  tagline: 'Java · Spring Boot · Angular · Python · FastAPI · LangChain · LangGraph · Qdrant',
  phone: '+91 93445 38422',
  email: 'gunal07052001@gmail.com',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, India',
  linkedinUrl: 'https://www.linkedin.com/in/gunal-g-a6b497261/',
  linkedinLabel: 'linkedin.com/in/gunal-g-a6b497261',
  heroGreeting: 'Hi, I’m Gunal G.',
  heroLead:
    'I build scalable enterprise applications, distributed microservices, and AI-powered solutions that solve real-world business problems.',
  heroBio:
    'With 3+ years of experience in Java, Spring Boot, Angular, and Python, I specialize in backend engineering, full-stack development, polyglot microservices architecture, and integrating Large Language Models into practical applications.',
  heroClosing:
    'I enjoy building end-to-end products, designing reliable backend systems, and exploring how Agentic AI can make software applications more intelligent and efficient.',
  aboutParagraphs: [
    'I’m a Java Full Stack Developer with 3+ years of professional experience developing enterprise software applications across healthcare, pharmacy management, and education technology domains.',
    'My primary expertise is in Java, Spring Boot, Angular, REST API development, and microservices architecture. I have experience designing backend services, developing frontend applications, integrating third-party systems, optimizing database operations, and implementing secure application workflows.',
    'Alongside full-stack development, I work on Applied AI and LLM-powered applications. My experience includes building Retrieval-Augmented Generation (RAG) systems, Natural Language to SQL (NL2SQL) applications, conversational AI assistants, and Agentic workflows using Python, FastAPI, LangChain, LangGraph, and Qdrant.',
    'I have also worked with polyglot microservices architecture, integrating Java-based business services with Python-based AI services.',
  ],
  philosophy:
    'Build reliable software, solve practical problems, and continuously explore technologies that improve the way applications work.',
  resumeSummary:
    'Java Full Stack Developer with 3+ years of experience designing and developing enterprise applications using Java, Spring Boot, Angular, and microservices architecture. Experienced in building scalable REST APIs, polyglot microservices, multi-tenant SaaS platforms, and payment gateway integrations. Hands-on experience in Applied AI application development, including RAG, NL2SQL, conversational AI, and Agentic AI workflows using Python, FastAPI, LangChain, LangGraph, and Qdrant.',
  contactHeadline: 'Let’s Connect',
  contactLead:
    'I’m interested in opportunities involving Java Full Stack Development, Backend Engineering, Microservices Architecture, Applied AI, and Agentic AI application development.',
  contactSubtext:
    'I’m always interested in connecting with developers, engineering teams, and organizations working on scalable software products and practical AI-powered solutions.',
  targetRoles: [
    'Java Full Stack Developer',
    'Java Backend Developer',
    'Applied AI Developer',
    'AI Application Developer',
    'LLM Application Developer',
    'Agentic AI Developer',
  ],
  education: {
    degree: 'B.E. – Computer Science and Engineering',
    institution: 'Adhiparasakthi Engineering College',
    university: 'Anna University, Chennai',
    location: 'Chennai, India',
    period: '2018 – 2022',
    cgpa: '7.6/10.0',
  },
};

export const HERO_METRICS: MetricItem[] = [
  {
    id: 'onboarding',
    value: '~1 min → 10s',
    label: 'Tenant DB Provisioning',
    sublabel: 'Parallel DB creation + Flyway migrations',
    accent: 'violet',
  },
  {
    id: 'radiology',
    value: '35% Faster',
    label: 'Radiology Image Access',
    sublabel: 'Orthanc DICOM Server + OHIF Viewer',
    accent: 'emerald',
  },
  {
    id: 'bloodbank',
    value: '99.9%',
    label: 'Blood Bank Accuracy',
    sublabel: 'Medeil Plus Cloud inventory tracking',
    accent: 'cyan',
  },
  {
    id: 'efficiency',
    value: '+20% / -15%',
    label: 'Efficiency & Uptime',
    sublabel: '+20% registration speed · 15% less POS downtime',
    accent: 'amber',
  },
];

export const ENGINEERING_EXPERTISE: ExpertiseItem[] = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    description:
      'Designing scalable backend services using Java, Spring Boot, REST APIs, Hibernate/JPA, and microservices architecture.',
    tags: ['Java', 'Spring Boot', 'Hibernate/JPA', 'REST APIs'],
    accent: 'cyan',
  },
  {
    id: 'polyglot',
    title: 'Polyglot Microservices',
    description:
      'Integrating services developed using different programming languages and frameworks. Experienced in connecting Java Spring Boot business services with Python FastAPI-based AI services through REST APIs.',
    tags: ['Java + Python', 'Spring Cloud Gateway', 'FastAPI'],
    accent: 'violet',
  },
  {
    id: 'saas',
    title: 'Multi-Tenant SaaS Development',
    description:
      'Building tenant onboarding, database provisioning, subscription management, authentication, tenant-level isolation, and dynamic datasource management.',
    tags: ['Flyway', 'DB Isolation', 'Dynamic Datasource'],
    accent: 'emerald',
  },
  {
    id: 'applied-ai',
    title: 'Applied AI Development',
    description:
      'Developing practical LLM-powered applications using RAG, NL2SQL, embeddings, vector databases, conversational memory, and Agentic workflows.',
    tags: ['RAG', 'NL2SQL', 'LangChain', 'LangGraph'],
    accent: 'cyan',
  },
  {
    id: 'ai-integration',
    title: 'AI Application Integration',
    description:
      'Connecting AI capabilities with enterprise business applications through APIs, service orchestration, database access, and contextual retrieval.',
    tags: ['Qdrant', 'SQLGlot', 'Service Orchestration'],
    accent: 'violet',
  },
  {
    id: 'payments',
    title: 'Payment Gateway Engineering',
    description:
      'Integrating payment providers with secure transaction initiation, callback verification, payment status tracking, and reconciliation workflows.',
    tags: ['Stripe', 'Razorpay', 'PayPal', 'ICICI Orange PG'],
    accent: 'amber',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Backend Development',
  'Frontend Development',
  'Applied AI & Agentic AI',
  'Python & AI Services',
  'Databases & Security',
  'Payments & Tools',
];

export const SKILLS: SkillNode[] = [
  // Backend Development
  { name: 'Java', category: 'Backend Development', level: 96, highlight: true },
  { name: 'Spring Boot', category: 'Backend Development', level: 96, highlight: true },
  { name: 'Spring Security', category: 'Backend Development', level: 92 },
  { name: 'Spring Cloud Gateway', category: 'Backend Development', level: 90 },
  { name: 'Hibernate / JPA', category: 'Backend Development', level: 92 },
  { name: 'JDBC', category: 'Backend Development', level: 88 },
  { name: 'REST APIs', category: 'Backend Development', level: 95 },
  { name: 'Microservices', category: 'Backend Development', level: 93, highlight: true },

  // Frontend Development
  { name: 'Angular', category: 'Frontend Development', level: 94, highlight: true },
  { name: 'Angular Material', category: 'Frontend Development', level: 90 },
  { name: 'TypeScript', category: 'Frontend Development', level: 92 },
  { name: 'JavaScript', category: 'Frontend Development', level: 90 },
  { name: 'HTML5', category: 'Frontend Development', level: 92 },
  { name: 'CSS3', category: 'Frontend Development', level: 90 },
  { name: 'Bootstrap', category: 'Frontend Development', level: 88 },

  // Applied AI & Agentic AI
  { name: 'LLM Integration', category: 'Applied AI & Agentic AI', level: 93, highlight: true },
  { name: 'RAG Systems', category: 'Applied AI & Agentic AI', level: 95, highlight: true },
  { name: 'NL2SQL', category: 'Applied AI & Agentic AI', level: 94, highlight: true },
  { name: 'LangChain', category: 'Applied AI & Agentic AI', level: 92, highlight: true },
  { name: 'LangGraph', category: 'Applied AI & Agentic AI', level: 93, highlight: true },
  { name: 'AI Agents & Workflows', category: 'Applied AI & Agentic AI', level: 91 },
  { name: 'Prompt Engineering', category: 'Applied AI & Agentic AI', level: 92 },
  { name: 'Embeddings & Vector Search', category: 'Applied AI & Agentic AI', level: 91 },
  { name: 'Qdrant', category: 'Applied AI & Agentic AI', level: 94, highlight: true },
  { name: 'SQLGlot', category: 'Applied AI & Agentic AI', level: 90 },

  // Python & AI Services
  { name: 'Python', category: 'Python & AI Services', level: 92, highlight: true },
  { name: 'FastAPI', category: 'Python & AI Services', level: 93, highlight: true },
  { name: 'AI Service Development', category: 'Python & AI Services', level: 92 },
  { name: 'API Integration', category: 'Python & AI Services', level: 94 },

  // Databases & Security
  { name: 'MySQL', category: 'Databases & Security', level: 94, highlight: true },
  { name: 'SQL', category: 'Databases & Security', level: 94 },
  { name: 'Redis', category: 'Databases & Security', level: 90 },
  { name: 'JWT Authentication', category: 'Databases & Security', level: 93 },
  { name: 'OAuth 2.0', category: 'Databases & Security', level: 91 },
  { name: 'Role-Based Access Control', category: 'Databases & Security', level: 92 },

  // Payments & Tools
  { name: 'Stripe', category: 'Payments & Tools', level: 92 },
  { name: 'Razorpay', category: 'Payments & Tools', level: 92 },
  { name: 'PayPal', category: 'Payments & Tools', level: 88 },
  { name: 'ICICI Orange PG', category: 'Payments & Tools', level: 88 },
  { name: 'Git & GitLab', category: 'Payments & Tools', level: 92 },
  { name: 'Maven', category: 'Payments & Tools', level: 90 },
  { name: 'Postman', category: 'Payments & Tools', level: 93 },
  { name: 'SonarQube', category: 'Payments & Tools', level: 86 },
  { name: 'Flyway', category: 'Payments & Tools', level: 92 },
  { name: 'Docker', category: 'Payments & Tools', level: 88 },
  {
    name: 'n8n (Self-Learning)',
    category: 'Payments & Tools',
    level: 78,
    note: 'Self-Learning; not used in the listed professional projects',
  },
];

export const RESUME_SKILL_GROUPS: { label: string; items: string }[] = [
  { label: 'Programming Languages', items: 'Java, Python, TypeScript, JavaScript, SQL' },
  {
    label: 'Backend Technologies',
    items: 'Spring Boot, Spring Security, Spring Cloud Gateway, Hibernate/JPA, JDBC, REST APIs, FastAPI',
  },
  { label: 'Frontend Technologies', items: 'Angular, Angular Material, HTML5, CSS3, Bootstrap' },
  { label: 'Architecture', items: 'Microservices, Polyglot Microservices, Multi-Tenant SaaS Architecture' },
  {
    label: 'Applied AI & LLM',
    items:
      'RAG, NL2SQL, AI Agents, Agentic Workflows, LangChain, LangGraph, Qdrant, Embeddings, Vector Search, Prompt Engineering, LLM Integration',
  },
  { label: 'Workflow Automation', items: 'n8n (Self-Learning; not used in the listed professional projects)' },
  { label: 'Databases', items: 'MySQL, Redis, Qdrant' },
  { label: 'Security', items: 'JWT, OAuth 2.0, Role-Based Access Control' },
  { label: 'Payment Gateways', items: 'Stripe, Razorpay, PayPal, ICICI Orange PG' },
  { label: 'Tools', items: 'Git, GitLab, Maven, Postman, SonarQube, Flyway, Docker' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'jd-software',
    role: 'Java Full Stack Developer',
    company: 'JD Software',
    location: 'Chennai, India',
    period: 'November 2025 – Present',
    current: true,
    summary:
      'Working on Edumaat, an education management and SaaS platform, developing enterprise ERP modules, microservices, subscription management, and Applied AI capabilities.',
    highlights: [
      'Develop education ERP applications using Java, Spring Boot microservices, Angular, Angular Material, and MySQL.',
      'Work with polyglot microservices architecture integrating Java Spring Boot services and Python FastAPI-based AI services through REST APIs.',
      'Design and implement REST APIs and business workflows across ERP modules (Admission, Identity, Master, Academics, Attendance, Examination, Finance, Canteen, LMS).',
      'Develop Applied AI solutions including RAG-based assistants, NL2SQL applications, AI-powered learning tools, and Agentic workflows using LangChain, LangGraph, and Qdrant.',
      'Implement multi-tenant SaaS capabilities including automated tenant provisioning, database isolation, subscription management, and secure payment verification & reconciliation workflows.',
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring Cloud Gateway',
      'Angular',
      'Angular Material',
      'MySQL',
      'Python',
      'FastAPI',
      'LangChain',
      'LangGraph',
      'Qdrant',
      'Flyway',
    ],
  },
  {
    id: 'vanuston',
    role: 'Full Stack Developer',
    company: 'Vanuston Intelligence Pvt. Ltd.',
    location: 'Chennai, India',
    period: 'June 2023 – October 2025',
    summary:
      'Worked on healthcare and pharmacy management applications, developing full-stack features and integrating healthcare technologies.',
    highlights: [
      'Developed enterprise healthcare and pharmacy management applications using Java, Spring Boot, Angular, and MySQL.',
      'Designed and optimized secure REST APIs and implemented Redis caching to improve API performance and application reliability.',
      'Integrated Orthanc DICOM Server with OHIF Viewer for medical image retrieval and implemented Clinical Decision Support System (CDSS) features.',
      'Developed modules covering pharmacy operations, hospital workflows, appointment scheduling, patient registration, inventory, and blood bank management.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'MySQL', 'Redis', 'Orthanc DICOM', 'OHIF Viewer'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'edumaat-erp',
    title: 'Edumaat ERP – Education Management System',
    role: 'Java Full Stack Developer with Applied AI',
    subtitle: 'Tutor AI · NL2SQL Chat Board · User Guide RAG · ERP & Payments',
    company: 'JD Software',
    period: 'November 2025 – Present',
    category: 'Education ERP & AI',
    accent: 'cyan',
    impactMetric: 'Polyglot Java + Python AI',
    description:
      'An education management platform managing institutional operations across Admission, Identity, Master, Academics, Attendance, Examination, Finance, Canteen, and LMS microservices, augmented with Applied AI capabilities.',
    highlights: [
      'Developed ERP modules across Admission, Identity, Master, Canteen, Examination, Attendance, Finance, and LMS microservices.',
      'Built Tutor AI using RAG architecture with document validation, embeddings, Qdrant semantic retrieval, streaming responses, conversational history, and voice-based interaction.',
      'Implemented AI-powered learning tools including Study Guides, Learning Roadmaps, Smart Summaries, Practice Exams, Concept Explanations, Spaced Repetition, and Note Translation.',
      'Developed NL2SQL Chat Board to convert natural-language questions into SQL across ERP services using intent detection, dynamic schema retrieval, API gateway routing, and SQLGlot validation (SELECT-only, table/column/JOIN checks).',
      'Implemented Agentic workflows, multi-service result aggregation, LangGraph session memory, and AI-generated answers, summaries, Excel exports, and PDF outputs.',
      'Built a RAG-based User Guide chatbot with Qdrant vector retrieval, Spring Boot & Angular integration, and Markdown-formatted responses.',
      'Integrated Stripe, Razorpay, PayPal, and ICICI Orange PG into student fee collection using the Strategy Pattern, common payment APIs, ICICI HMAC-SHA256 callback validation, and transaction reconciliation.',
    ],
    featureGroups: [
      {
        title: '1. Tutor AI – AI-Powered Learning Assistant',
        description:
          'RAG-based learning assistant allowing users to upload educational documents and interact with content through contextual AI conversations.',
        items: [
          'Document validation and processing, embedding generation, and vector storage in Qdrant.',
          'Context-aware question answering, streaming AI responses, conversational history, and voice-based interaction with spoken responses.',
          'AI-powered study guides, learning roadmaps, smart summaries, practice exams, concept explanations, spaced repetition, and note translation.',
        ],
      },
      {
        title: '2. NL2SQL Chat Board – Natural Language Database Querying',
        description:
          'AI-powered interface enabling users to retrieve ERP information using natural-language questions instead of manually writing SQL queries.',
        items: [
          'Natural-language question understanding, intent detection, dynamic schema retrieval, service identification, and API gateway-based routing.',
          'SQL generation and validation using SQLGlot with SELECT-only query restrictions and table, column, and JOIN validation.',
          'Multi-service result aggregation, LangGraph-based conversational session memory, voice interaction, prompt history, and Excel/PDF outputs.',
        ],
      },
      {
        title: '3. User Guide RAG Chatbot',
        description: 'AI chatbot answering application-related questions grounded in Edumaat documentation.',
        items: [
          'User guide document retrieval with Qdrant-based vector search and context-aware responses.',
          'Spring Boot and Angular integration with Markdown-formatted AI responses.',
        ],
      },
      {
        title: '4. ERP Business Modules',
        items: [
          'LMS: Course creation, AI-assisted learning content, quiz configuration, course catalog, enrollment, and analytics.',
          'Examination: Examination timetable management, calendar integration, PDF export, and drag-and-drop examination hall allocation.',
          'Student Subject Registration: Core and mandatory subject auto-assignment, pagination, and Excel export.',
        ],
      },
      {
        title: '5. Payment Gateway Integration',
        items: [
          'Integrated Stripe, Razorpay, PayPal, and ICICI Orange PG into student fee collection using common initiation/verification APIs and Strategy Pattern.',
          'Dynamic gateway configuration management, secure transaction verification, ICICI HMAC-SHA256 callback validation, reconciliation, and fee updates.',
        ],
      },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring Cloud Gateway',
      'Hibernate/JPA',
      'Angular',
      'Angular Material',
      'MySQL',
      'Python',
      'FastAPI',
      'LangChain',
      'LangGraph',
      'Qdrant',
      'SQLGlot',
      'Stripe',
      'Razorpay',
      'PayPal',
      'ICICI Orange PG',
    ],
    architectureNodes: [
      'Angular UI',
      'Spring Cloud Gateway',
      'Java ERP Microservices',
      'Python FastAPI AI',
      'LangGraph & Qdrant',
    ],
  },
  {
    id: 'edumaat-saas',
    title: 'Edumaat SaaS – Multi-Tenant Subscription Platform',
    role: 'Java Full Stack Developer with Applied AI',
    subtitle: 'Parallel DB Provisioning · Subscription Billing · Isolated Tenant AI',
    company: 'JD Software',
    period: 'November 2025 – Present',
    category: 'Multi-Tenant SaaS',
    accent: 'violet',
    impactMetric: '~1 min → 10s Provisioning',
    description:
      'Multi-tenant subscription platform extending Edumaat ERP so each educational institution receives its own tenant environment, isolated database, subscription configuration, and isolated Qdrant AI resources.',
    highlights: [
      'Implemented automated tenant registration, automatic database creation, and Flyway migrations—reducing registration time from ~1 minute to 10 seconds via parallel database provisioning.',
      'Developed subscription and billing management covering plans, user-count-based pricing, upgrades, renewals, free trials, trial expiry scheduling, invoices, coupons, and GST workflows.',
      'Implemented JWT authentication, Google OAuth, refresh-token rotation using HttpOnly cookies, tenant-wise roles and navigation permissions, and dynamic datasource refresh without application restarts.',
      'Integrated Stripe, Razorpay, and PayPal for subscription payments, upgrades, and renewals with INR/USD and country-based gateway selection.',
      'Extended NL2SQL and Tutor AI with JWT-based tenant resolution, isolated database query execution, tenant-specific document storage, automatic Qdrant collection creation/deletion, and a RAG User Guide chatbot.',
    ],
    featureGroups: [
      {
        title: '1. Tenant Onboarding and Provisioning',
        items: [
          'Automated tenant registration, onboarding, and automatic tenant database creation with Flyway migrations.',
          'Parallel database provisioning reducing registration time from approximately 1 minute to 10 seconds.',
          'Provisioned ERP services and module access based on subscription plans.',
        ],
      },
      {
        title: '2. Subscription and Billing Management',
        items: [
          'Subscription plans, pricing configurations, user-count-based pricing, upgrades, renewals, and free trials with expiry scheduling.',
          'Billing, invoices, coupons, and GST workflows.',
        ],
      },
      {
        title: '3. Authentication and Authorization',
        items: [
          'JWT-based authentication, Google OAuth, and refresh-token rotation using HttpOnly cookies.',
          'Tenant-specific authentication, tenant-wise roles, navigation permissions, usage limits, and dynamic datasource refresh without restarts.',
        ],
      },
      {
        title: '4. Payment Integration',
        items: [
          'Stripe, Razorpay, and PayPal integration for subscription payments, upgrades, and renewals.',
          'INR/USD currency support and country-based gateway selection.',
        ],
      },
      {
        title: '5. Tenant-Specific AI Integration',
        items: [
          'Tenant-specific schema retrieval and isolated NL2SQL execution via JWT-based tenant resolution.',
          'Extended Tutor AI with tenant-specific document storage and automatic Qdrant collection creation and deletion for tenant lifecycle management.',
          'Integrated RAG-based User Guide chatbot into the SaaS application.',
        ],
      },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Angular',
      'MySQL',
      'Flyway',
      'JWT',
      'OAuth 2.0',
      'Python',
      'FastAPI',
      'Qdrant',
      'Stripe',
      'Razorpay',
      'PayPal',
    ],
    architectureNodes: [
      'JWT + Google OAuth',
      'Parallel DB Creator',
      'Flyway Migrator',
      'Tenant Datasource Isolation',
      'Tenant Qdrant Lifecycle',
    ],
  },
  {
    id: 'medeil-plus',
    title: 'Medeil Plus Cloud – Hospital Management System',
    role: 'Full Stack Developer',
    subtitle: 'Orthanc DICOM & OHIF Viewer · NABH CDSS Alerts · Blood Bank',
    company: 'Vanuston Intelligence Pvt. Ltd.',
    period: 'June 2023 – October 2025',
    category: 'Healthcare Cloud',
    accent: 'emerald',
    impactMetric: '35% Faster Radiology · 99.9% Accuracy',
    description:
      'Hospital management system streamlining hospital operations, patient registration, appointments, clinical workflows, medical imaging, and healthcare information management.',
    highlights: [
      'Developed appointment scheduling and patient registration modules, improving operational efficiency by 20%.',
      'Integrated Orthanc DICOM Server with OHIF Viewer for medical image storage, retrieval, and visualization, reducing radiology image access time by 35%.',
      'Implemented NABH-compliant prescription alerts using a Clinical Decision Support System (CDSS).',
      'Enhanced blood bank management workflows with improved inventory tracking, achieving 99.9% inventory accuracy.',
      'Optimized database operations and application performance.',
    ],
    achievements: [
      'Improved appointment and registration efficiency by 20%.',
      'Reduced radiology image access time by 35%.',
      'Achieved 99.9% blood bank inventory accuracy.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'MySQL', 'Orthanc DICOM', 'OHIF Viewer'],
    architectureNodes: [
      'Angular Clinical UI',
      'Spring Boot APIs',
      'CDSS & Blood Bank',
      'Orthanc DICOM Server',
      'OHIF Radiology Viewer',
    ],
  },
  {
    id: 'medeil-pos',
    title: 'Medeil Cloud POS – Pharmacy Management System',
    role: 'Full Stack Developer',
    subtitle: 'Barcode Billing · Supply Chain Workflows · Inventory & Sales',
    company: 'Vanuston Intelligence Pvt. Ltd.',
    period: 'June 2023 – October 2025',
    category: 'Pharmacy POS',
    accent: 'cyan',
    impactMetric: '15% Downtime Reduction',
    description:
      'Cloud-based pharmacy management application managing pharmacy operations including sales, billing, inventory, purchasing, and vendor-to-pharmacy supply chain workflows.',
    highlights: [
      'Developed frontend components and REST APIs for sales, inventory, purchase, and product master modules.',
      'Implemented vendor and customer management APIs, improving data exchange and reducing downtime by 15%.',
      'Developed barcode-based billing workflows to improve transaction accuracy and billing efficiency.',
      'Contributed to supply chain management workflows for vendor-to-pharmacy inventory operations.',
    ],
    achievements: ['Reduced downtime by 15% through improved vendor and customer management integration.'],
    stack: ['Java', 'Spring Boot', 'Angular', 'MySQL'],
    architectureNodes: [
      'Angular POS Terminal',
      'Spring Boot REST APIs',
      'Barcode Billing',
      'Vendor Supply Chain',
      'MySQL Database',
    ],
  },
];

export const AI_PIPELINES: AIPipelineSpec[] = [
  {
    id: 'nl2sql',
    name: 'NL2SQL Chat Board',
    tagline: 'LangGraph + FastAPI + Qdrant Schema Retrieval + SQLGlot Guardrails',
    badge: 'Agentic NL2SQL',
    protocol: 'Java Gateway → FastAPI',
    scopeMetric: '5-Stage Pipeline',
    nodes: [
      {
        id: 'query',
        label: 'Natural Query',
        role: 'User Input & Intent Detection',
        color: '#22d3ee',
        position: [-4.4, 0, 0],
        capabilities: ['User natural-language input', 'Intent Detection', 'Prompt History'],
      },
      {
        id: 'qdrant',
        label: 'Qdrant Schema',
        role: 'Dynamic Schema & Service Discovery',
        color: '#8b5cf6',
        position: [-2.2, 0.25, 0],
        capabilities: ['Dynamic Schema Retrieval', 'Table and Column Discovery', 'Service Identification'],
      },
      {
        id: 'langgraph',
        label: 'LangGraph Planning',
        role: 'Session Memory & Service Routing',
        color: '#38bdf8',
        position: [0, 0, 0],
        capabilities: ['Session Memory', 'Service Routing', 'Execution Planning'],
      },
      {
        id: 'sqlglot',
        label: 'SQLGlot Guard',
        role: 'AST Read-Only & JOIN Validation',
        color: '#10b981',
        position: [2.2, 0.25, 0],
        capabilities: ['SELECT-Only Validation', 'Table Validation', 'Column Validation', 'JOIN Validation'],
      },
      {
        id: 'merge',
        label: 'Result Aggregator',
        role: 'Multi-Service Merge & Exports',
        color: '#f59e0b',
        position: [4.4, 0, 0],
        capabilities: ['Multi-Service Aggregation', 'AI Summary Generation', 'Excel and PDF Outputs'],
      },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
    samplePrompts: [
      {
        prompt: 'Show pending fee balances for students across Admission and Finance modules.',
        trace: [
          {
            step: '01. Natural Query',
            detail: 'Parsed natural-language prompt, recorded Prompt History, and detected multi-module fee intent.',
            status: 'done',
          },
          {
            step: '02. Qdrant Schema',
            detail: 'Retrieved Admission and Finance table & column metadata and identified target ERP services.',
            status: 'done',
          },
          {
            step: '03. LangGraph Planning',
            detail: 'Loaded LangGraph session memory and planned isolated tenant routing via Spring Cloud Gateway.',
            status: 'done',
          },
          {
            step: '04. SQLGlot Guard',
            detail: 'Verified SELECT-only AST compliance alongside table, column, and JOIN validation rules.',
            status: 'verified',
          },
          {
            step: '05. Result Aggregator',
            detail: 'Simulated multi-service aggregation into an AI summary with Excel and PDF export options.',
            status: 'verified',
          },
        ],
        output:
          'Frontend Demonstration: Structured Admission and Finance pending fee summary prepared with Excel and PDF export triggers.',
      },
      {
        prompt: 'Compare attendance percentage and examination performance by department.',
        trace: [
          {
            step: '01. Natural Query',
            detail: 'Parsed comparative analytics prompt and detected Attendance + Examination intent.',
            status: 'done',
          },
          {
            step: '02. Qdrant Schema',
            detail: 'Discovered department, attendance, and exam result tables and columns via Qdrant.',
            status: 'done',
          },
          {
            step: '03. LangGraph Planning',
            detail: 'Planned parallel service routing across Attendance and Examination with session memory.',
            status: 'done',
          },
          {
            step: '04. SQLGlot Guard',
            detail: 'Enforced SELECT-only constraints and validated department JOIN keys with SQLGlot.',
            status: 'verified',
          },
          {
            step: '05. Result Aggregator',
            detail: 'Merged cross-service department outputs into an AI summary ready for follow-up queries.',
            status: 'verified',
          },
        ],
        output:
          'Frontend Demonstration: Cross-service Attendance and Examination comparison synthesized with conversational follow-up state.',
      },
    ],
  },
  {
    id: 'tutor-ai',
    name: 'Tutor AI – Learning Assistant',
    tagline: 'Tenant-Isolated Qdrant RAG + Streaming Responses + Voice Interaction',
    badge: 'RAG Learning Engine',
    protocol: 'Tenant-Isolated Qdrant',
    scopeMetric: 'Study & Exam Tools',
    nodes: [
      {
        id: 'upload',
        label: 'Doc Validation',
        role: 'Educational Document Processing',
        color: '#22d3ee',
        position: [-4.4, 0, 0],
        capabilities: ['Document validation', 'Syllabus & note parsing', 'Tenant-scoped ingestion'],
      },
      {
        id: 'embed',
        label: 'Embeddings',
        role: 'Semantic Chunking & Vector Storage',
        color: '#818cf8',
        position: [-2.2, 0.25, 0],
        capabilities: ['Semantic chunking', 'Embedding generation', 'Metadata tagging'],
      },
      {
        id: 'qdrant',
        label: 'Tenant Qdrant',
        role: 'Tenant-Wise Vector Collections',
        color: '#a855f7',
        position: [0, 0, 0],
        capabilities: ['Tenant-wise vector search', 'Isolated collection lifecycle', 'Context ranking'],
      },
      {
        id: 'tools',
        label: 'Learning Tools',
        role: 'Study Guide, Exam, Spaced Rep',
        color: '#10b981',
        position: [2.2, 0.25, 0],
        capabilities: ['Study Guides & Roadmaps', 'Practice Exams & Smart Summaries', 'Spaced Repetition'],
      },
      {
        id: 'stream',
        label: 'Stream & Voice',
        role: 'Streaming QA, Spoken Output & Translate',
        color: '#38bdf8',
        position: [4.4, 0, 0],
        capabilities: ['Streaming AI responses', 'Voice interaction & spoken output', 'Note Translation'],
      },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
    samplePrompts: [
      {
        prompt: 'Create a study guide, practice exam, and spaced repetition notes from my uploaded syllabus.',
        trace: [
          {
            step: '01. Doc Validation',
            detail: 'Validated uploaded educational document for tenant-scoped ingestion.',
            status: 'done',
          },
          {
            step: '02. Embeddings',
            detail: 'Split syllabus material into semantic chunks and generated dense embeddings.',
            status: 'done',
          },
          {
            step: '03. Tenant Qdrant',
            detail: 'Retrieved top contextual chunks from the tenant-isolated Qdrant collection.',
            status: 'verified',
          },
          {
            step: '04. Learning Tools',
            detail: 'Synthesized Study Guide, Learning Roadmap, Practice Exam, and Spaced Repetition cards.',
            status: 'done',
          },
          {
            step: '05. Stream & Voice',
            detail: 'Delivered streaming response with Note Translation and spoken voice hooks.',
            status: 'verified',
          },
        ],
        output:
          'Frontend Demonstration: Streaming Study Guide, Practice Exam, and Spaced Repetition deck grounded in uploaded tenant documents.',
      },
    ],
  },
  {
    id: 'rag-chatbot',
    name: 'User Guide RAG Chatbot',
    tagline: 'Spring Boot + Angular + Qdrant Documentation Retrieval',
    badge: 'Docs RAG Assistant',
    protocol: 'Spring Boot + Angular',
    scopeMetric: 'Markdown QA',
    nodes: [
      {
        id: 'angular',
        label: 'Angular UI',
        role: 'Markdown Chat Interface',
        color: '#f43f5e',
        position: [-4.4, 0, 0],
        capabilities: ['Interactive chat UI', 'Markdown rendering', 'Contextual help trigger'],
      },
      {
        id: 'spring',
        label: 'Spring Boot API',
        role: 'JWT & Tenant Auth Integration',
        color: '#10b981',
        position: [-2.2, 0.25, 0],
        capabilities: ['JWT verification', 'Tenant context routing', 'API orchestration'],
      },
      {
        id: 'fastapi',
        label: 'FastAPI AI',
        role: 'RAG Retrieval Orchestration',
        color: '#38bdf8',
        position: [0, 0, 0],
        capabilities: ['Query preprocessing', 'Prompt assembly', 'FastAPI service layer'],
      },
      {
        id: 'qdrant',
        label: 'Qdrant Index',
        role: 'Edumaat User Guide Vectors',
        color: '#8b5cf6',
        position: [2.2, 0.25, 0],
        capabilities: ['Documentation embeddings', 'Semantic passage retrieval', 'Module filtering'],
      },
      {
        id: 'answer',
        label: 'Markdown Reply',
        role: 'Context-Aware App Guidance',
        color: '#22d3ee',
        position: [4.4, 0, 0],
        capabilities: ['Context-aware answers', 'Step-by-step Markdown output', 'ERP module guidance'],
      },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
    samplePrompts: [
      {
        prompt: 'How do I allocate examination halls using drag-and-drop in Edumaat ERP?',
        trace: [
          {
            step: '01. Angular UI',
            detail: 'Captured user documentation question from the Edumaat Angular chat interface.',
            status: 'done',
          },
          {
            step: '02. Spring Boot API',
            detail: 'Authenticated tenant session and forwarded request to the FastAPI AI service.',
            status: 'done',
          },
          {
            step: '03. FastAPI AI',
            detail: 'Executed retrieval query pipeline for Examination module documentation.',
            status: 'done',
          },
          {
            step: '04. Qdrant Index',
            detail: 'Matched relevant Edumaat User Guide passages via Qdrant vector retrieval.',
            status: 'verified',
          },
          {
            step: '05. Markdown Reply',
            detail: 'Formatted step-by-step Hall Allocation guidance in Markdown.',
            status: 'verified',
          },
        ],
        output:
          'Frontend Demonstration: Markdown-formatted instructions covering timetables, drag-and-drop hall allocation, and PDF export.',
      },
    ],
  },
];

export interface RAGChunk {
  id: string;
  source: string;
  title: string;
  keywords: string[];
  content: string;
  metric?: string;
}

export const RESUME_RAG_CHUNKS: RAGChunk[] = [
  {
    id: 'chunk-summary',
    source: 'Profile & Positioning',
    title: 'Java Full Stack Developer | Applied AI & LLM Applications',
    keywords: [
      'summary',
      'experience',
      'years',
      'about',
      'who',
      'gunal',
      'overview',
      'stack',
      'profile',
      'recruiter',
      'hire',
      'role',
      'java',
      'full stack',
    ],
    content:
      'Gunal G is a Java Full Stack Developer in Chennai, India with 3+ years of experience building enterprise applications across healthcare, pharmacy management, and education technology using Java, Spring Boot, Angular, and MySQL, alongside Applied AI solutions using Python, FastAPI, LangChain, LangGraph, and Qdrant.',
    metric: '3+ Years Experience',
  },
  {
    id: 'chunk-jd',
    source: 'Experience · JD Software',
    title: 'Java Full Stack Developer (Nov 2025 – Present)',
    keywords: ['jd', 'software', 'current', 'edumaat', 'polyglot', 'microservices', 'erp', 'responsibilities'],
    content:
      'At JD Software (Nov 2025 – Present), Gunal works on Edumaat, an education management and SaaS platform. He builds Java Spring Boot microservices, Angular & Angular Material UIs, polyglot REST integrations with Python FastAPI AI services, multi-tenant provisioning, subscription workflows, and payment integrations.',
    metric: 'Current Role · Chennai',
  },
  {
    id: 'chunk-tutor-ai',
    source: 'Edumaat ERP · Tutor AI',
    title: 'Tutor AI – AI-Powered Learning Assistant',
    keywords: [
      'tutor',
      'ai',
      'rag',
      'lms',
      'study',
      'guide',
      'roadmap',
      'exam',
      'spaced',
      'repetition',
      'translator',
      'voice',
      'streaming',
      'qdrant',
      'learning',
    ],
    content:
      'Built Tutor AI inside Edumaat ERP: a RAG-based learning assistant supporting document validation and processing, embeddings, Qdrant semantic retrieval, streaming responses, conversational history, voice interaction with spoken responses, study guides, learning roadmaps, smart summaries, practice exams, concept explanations, spaced repetition, and note translation.',
    metric: 'Tenant-Isolated RAG',
  },
  {
    id: 'chunk-nl2sql',
    source: 'Edumaat ERP · NL2SQL Chat Board',
    title: 'NL2SQL with LangGraph, Qdrant & SQLGlot',
    keywords: [
      'nl2sql',
      'sql',
      'langgraph',
      'langchain',
      'sqlglot',
      'fastapi',
      'schema',
      'admission',
      'finance',
      'canteen',
      'attendance',
      'examination',
      'memory',
      'natural language',
      'excel',
      'pdf',
    ],
    content:
      'Built NL2SQL Chat Board enabling natural-language ERP querying across microservices. Features intent detection, dynamic schema retrieval, API gateway routing, SQLGlot validation (SELECT-only restrictions, table/column/JOIN validation), multi-service result aggregation, LangGraph session memory, voice interaction, and Excel/PDF exports.',
    metric: 'SQLGlot Validated',
  },
  {
    id: 'chunk-erp-modules',
    source: 'Edumaat ERP · Modules & Payments',
    title: 'User Guide Chatbot, ERP Modules & Payment Gateways',
    keywords: [
      'chatbot',
      'user guide',
      'lms',
      'examination',
      'timetable',
      'hall',
      'registration',
      'payment',
      'stripe',
      'razorpay',
      'paypal',
      'icici',
      'hmac',
      'strategy pattern',
    ],
    content:
      'Delivered a RAG-based User Guide chatbot (Qdrant + Spring Boot + Angular, Markdown output), LMS & Examination modules (drag-and-drop hall allocation, timetable, PDF/Excel exports), and fee payment integration for Stripe, Razorpay, PayPal, and ICICI Orange PG using the Strategy Pattern and ICICI HMAC-SHA256 callback validation.',
    metric: '4 Payment Gateways',
  },
  {
    id: 'chunk-saas',
    source: 'Edumaat SaaS Platform',
    title: 'Multi-Tenant Onboarding, Auth & Tenant AI Isolation',
    keywords: [
      'saas',
      'multi-tenant',
      'tenant',
      'flyway',
      'onboarding',
      '10 seconds',
      'minute',
      'parallel',
      'oauth',
      'jwt',
      'httponly',
      'gst',
      'subscription',
      'billing',
      'invoice',
      'datasource',
    ],
    content:
      'Built Edumaat SaaS tenant onboarding with automated database creation and Flyway migrations—cutting registration time from ~1 minute to 10 seconds via parallel provisioning. Implemented subscriptions, user-count pricing, trials, invoices, coupons, GST, JWT, Google OAuth, HttpOnly refresh-token rotation, zero-restart datasource refresh, and tenant-isolated Qdrant collections.',
    metric: '~1 min → 10s Provisioning',
  },
  {
    id: 'chunk-vanuston',
    source: 'Vanuston Intelligence · Medeil Plus & POS',
    title: 'Healthcare DICOM, CDSS, Blood Bank & Pharmacy POS',
    keywords: [
      'healthcare',
      'hospital',
      'pharmacy',
      'medeil',
      'vanuston',
      'dicom',
      'orthanc',
      'ohif',
      'radiology',
      'cdss',
      'nabh',
      'blood',
      'redis',
      'barcode',
      'downtime',
      '35%',
      '20%',
      '15%',
      '99.9%',
    ],
    content:
      'At Vanuston Intelligence (Jun 2023 – Oct 2025), Gunal built Medeil Plus Cloud (Hospital Management) and Medeil Cloud POS (Pharmacy). Achievements: +20% appointment/registration efficiency, 35% faster radiology access via Orthanc DICOM + OHIF Viewer, NABH-compliant CDSS alerts, 99.9% blood bank inventory accuracy, Redis caching, and 15% downtime reduction via vendor/customer APIs and barcode billing.',
    metric: '35% Faster Radiology · 99.9% Accuracy',
  },
  {
    id: 'chunk-skills-edu',
    source: 'Skills, Tools & Education',
    title: 'Technical Stack, n8n Note, Education & Contact',
    keywords: [
      'education',
      'degree',
      'college',
      'university',
      'anna',
      'cgpa',
      'contact',
      'email',
      'phone',
      'linkedin',
      'location',
      'chennai',
      'n8n',
      'docker',
      'skills',
    ],
    content:
      'Holds a B.E. in Computer Science and Engineering from Adhiparasakthi Engineering College, Anna University, Chennai (2018 – 2022, CGPA 7.6/10.0). Tools include Git, GitLab, Maven, Postman, SonarQube, Flyway, Docker, plus n8n (self-learning; not used in the listed professional projects). Contact: gunal07052001@gmail.com | +91 93445 38422.',
    metric: 'B.E. CSE · Anna University',
  },
];

export type AIPersonaMode = 'Recruiter Brief' | 'AI Architect' | 'Full Stack Deep-Dive';

export interface RAGQueryResult {
  answer: string;
  chunks: (RAGChunk & { score: number })[];
  latencyMs: number;
  pipelineTag: string;
}

export function queryResumeRAG(query: string, mode: AIPersonaMode): RAGQueryResult {
  const q = query.toLowerCase();
  const tokens = q.split(/[^a-z0-9]+/).filter((t) => t.length > 1);

  const scored = RESUME_RAG_CHUNKS.map((chunk) => {
    let hits = 0;
    for (const kw of chunk.keywords) {
      if (q.includes(kw)) hits += 2.2;
      for (const tok of tokens) {
        if (kw.includes(tok) || tok.includes(kw)) hits += 1;
      }
    }
    const contentLower = chunk.content.toLowerCase();
    for (const tok of tokens) {
      if (contentLower.includes(tok)) hits += 0.5;
    }
    const rawScore = Math.min(0.98, 0.42 + hits * 0.075);
    return { ...chunk, score: Number(rawScore.toFixed(2)) };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const top = scored[0];
  let prefix = '';
  if (mode === 'Recruiter Brief') {
    prefix = '[Recruiter Executive Summary] ';
  } else if (mode === 'AI Architect') {
    prefix = '[Applied AI Architecture Trace] ';
  } else {
    prefix = '[Full-Stack & Microservices Breakdown] ';
  }

  let answer = '';
  if (top.score < 0.55) {
    answer = `${prefix}Gunal G is a Java Full Stack Developer (3+ years) specializing in Java, Spring Boot, Angular, and MySQL, with Applied AI experience in Python, FastAPI, LangChain, LangGraph, and Qdrant. Key results include parallel tenant DB provisioning (~1 minute to 10 seconds), 35% faster radiology DICOM access, 99.9% blood bank inventory accuracy, and 15% pharmacy POS downtime reduction.`;
  } else {
    const supporting = scored
      .slice(1)
      .filter((c) => c.score >= 0.56)
      .map((c) => c.content)
      .join(' ');
    answer = `${prefix}${top.content}${supporting ? ' ' + supporting : ''}`;
  }

  return {
    answer,
    chunks: scored,
    latencyMs: 14 + (tokens.length % 9),
    pipelineTag:
      mode === 'AI Architect'
        ? 'Qdrant Retrieval + LangGraph'
        : mode === 'Full Stack Deep-Dive'
          ? 'Spring Gateway → FastAPI'
          : 'Verified Resume Grounding',
  };
}

export function buildPlainTextResume(): string {
  return `GUNAL G
Java Full Stack Developer | Applied AI & LLM Applications
Location: Chennai, India | Phone: +91 93445 38422
Email: gunal07052001@gmail.com | LinkedIn: https://www.linkedin.com/in/gunal-g-a6b497261/

PROFESSIONAL SUMMARY
${PROFILE.resumeSummary}

TECHNICAL SKILLS
${RESUME_SKILL_GROUPS.map((g) => `- ${g.label}: ${g.items}`).join('\n')}

PROFESSIONAL EXPERIENCE
JD SOFTWARE — Java Full Stack Developer | Chennai, India (November 2025 – Present)
${EXPERIENCES[0].highlights.map((h) => `• ${h}`).join('\n')}

VANUSTON INTELLIGENCE PVT. LTD. — Full Stack Developer | Chennai, India (June 2023 – October 2025)
${EXPERIENCES[1].highlights.map((h) => `• ${h}`).join('\n')}

PROJECTS
${PROJECTS.map(
  (p, idx) =>
    `${idx + 1}. ${p.title.toUpperCase()}
   Technologies: ${p.stack.join(', ')}
${p.highlights.map((h) => `   • ${h}`).join('\n')}`
).join('\n\n')}

EDUCATION
${PROFILE.education.institution}
${PROFILE.education.degree} | ${PROFILE.education.university}
${PROFILE.education.period} | CGPA: ${PROFILE.education.cgpa}
`;
}
